import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BRAND_LOGO_URL } from '../data/assets';
import { COMPANY_CONTACT } from '../data/company';
import { LabelLayout, PackType } from '../types';

export interface Pack3DViewerHandle {
  resetCamera: () => void;
  zoomBy: (factor: number) => void;
}

export interface Pack3DViewerProps {
  packType: PackType;
  brand: string;
  generic: string;
  pack: string;
  primary: string;
  accent: string;
  layout: LabelLayout;
  lang: string;
  exploded?: boolean;
  initialZ?: number;
  className?: string;
  ariaLabel?: string;
}

const GROUND_Y = -1.1;
const GOLD_HEX = '#C9A227';

/** Only draw a tablet score line when the real dosage form is commonly scored (not coated/DR/EC/SR). */
function shouldTabletHaveScoreLine(generic: string): boolean {
  const g = String(generic || '');
  if (/film-coated|enteric|gastro-resistant|prolonged|sustained|delayed|chewable|capsule|effervescent/i.test(g)) {
    return false;
  }
  return /\b(paracetamol|acetaminophen|chloroquine|co-trimoxazole|sulfamethoxazole|metronidazole|artemether|lumefantrine)\b/i.test(
    g
  );
}

/** Shift an object vertically so its exact world-space bounding-box bottom rests flush on groundY. */
const _groundBox = new THREE.Box3();
function seatOnFloor(obj: THREE.Object3D, groundY = GROUND_Y): void {
  obj.updateMatrixWorld(true);
  _groundBox.setFromObject(obj);
  if (isFinite(_groundBox.min.y)) {
    obj.position.y += groundY - _groundBox.min.y;
  }
}

interface BlisterConfig {
  cols: number;
  rows: number;
  w: number;
  d: number;
  tabletScale: number;
  domeR: number;
  domeScale: [number, number, number];
  looseXOffsets: [number, number];
  blisterZOffset: number;
  addPerfLines: boolean;
}

function getBlisterConfig(pack: string, generic: string): BlisterConfig {
  const p = String(pack || '');
  const g = String(generic || '');
  // Artemether 20 mg + Lumefantrine 120 mg (1 x 24 tablet blister strip -> 8 x 3)
  if (/\b1\s*x\s*24\b|\b24\s*tablet/i.test(p)) {
    return {
      cols: 8,
      rows: 3,
      w: 2.38,
      d: 1.08,
      tabletScale: 0.72,
      domeR: 0.112,
      domeScale: [0.78, 0.82, 1.24],
      looseXOffsets: [1.34, 1.56],
      blisterZOffset: 0.08,
      addPerfLines: true,
    };
  }
  // Artemether 80 mg + Lumefantrine 480 mg (1 x 6 tablet blister strip -> 3 x 2)
  if ((/artemether|lumefantrine/i.test(g) && /\b6\b/.test(p)) || /\b1\s*x\s*6\b/i.test(p)) {
    return {
      cols: 3,
      rows: 2,
      w: 1.68,
      d: 0.94,
      tabletScale: 0.98,
      domeR: 0.125,
      domeScale: [1.0, 0.92, 1.44],
      looseXOffsets: [1.02, 1.3],
      blisterZOffset: 0.04,
      addPerfLines: true,
    };
  }
  // Default 10-tablet blister strip (5 x 2) — unchanged layout & size
  return {
    cols: 5,
    rows: 2,
    w: 1.92,
    d: 0.88,
    tabletScale: 0.78,
    domeR: 0.118,
    domeScale: [0.84, 0.88, 1.32],
    looseXOffsets: [0.96, 1.24],
    blisterZOffset: 0,
    addPerfLines: false,
  };
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl =
      (probe.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probe.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return isSoft;
  } catch {
    return true;
  }
}

function drawWrappedLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  lineHeight: number,
  maxLines: number,
  maxWidth: number,
  fontSpec: string
): number {
  ctx.font = fontSpec;
  const words = String(text || '')
    .split(/\s+/)
    .filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (let i = 0; i < words.length; i++) {
    const test = current ? `${current} ${words[i]}` : words[i];
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        current = [current, ...words.slice(i + 1)].join(' ');
        break;
      }
    }
  }
  if (current) lines.push(current);
  const clipped = lines.slice(0, maxLines);
  clipped.forEach((ln, idx) => {
    ctx.fillText(ln, x, startY + idx * lineHeight, maxWidth);
  });
  return clipped.length;
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number
) {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x - 10, y - 8, width + 20, height + 38);
  ctx.strokeStyle = 'rgba(11, 37, 69, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 10, y - 8, width + 20, height + 38);

  const pattern = [
    3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 2, 1, 1, 4, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 1, 2, 4, 1,
    2, 1, 3, 1, 2, 2, 1, 3,
  ];
  const total = pattern.reduce((a, b) => a + b, 0);
  const unit = width / total;
  let cx = x;
  ctx.fillStyle = '#0F172A';
  pattern.forEach((w, idx) => {
    if (idx % 2 === 0) {
      const barH = idx === 0 || idx === pattern.length - 2 ? height + 10 : height;
      ctx.fillRect(cx, y, Math.max(1.5, w * unit), barH);
    }
    cx += w * unit;
  });

  ctx.fillStyle = '#334155';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('8 906123 456789', x + width * 0.5, y + height + 22);
  ctx.textAlign = 'left';
}

function drawManufacturerBlock(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  x: number,
  y: number,
  maxWidth: number
) {
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText('Manufactured & Exported by:', x, y);

  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    const targetH = 52;
    const ratio = logoImg.naturalWidth / logoImg.naturalHeight;
    const targetW = Math.min(240, targetH * ratio);
    ctx.drawImage(logoImg, x, y + 10, targetW, targetH);
  } else {
    ctx.fillStyle = '#0B2545';
    ctx.font = '700 32px Sora, sans-serif';
    ctx.fillText('ASPIRIN', x, y + 40);
    ctx.fillStyle = '#0D9488';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('HEALTHCARE', x + 2, y + 60);
  }

  ctx.fillStyle = '#334155';
  ctx.font = '500 17px Inter, sans-serif';
  const line1 = 'Fortune Gateway, Chhani Jakatnaka,';
  const line2 = 'Vadodara, Gujarat 390024, India';
  ctx.fillText(line1, x, y + 86, maxWidth);
  ctx.fillText(line2, x, y + 108, maxWidth);
  ctx.fillStyle = '#0B2545';
  ctx.font = '600 17px Inter, sans-serif';
  ctx.fillText(COMPANY_CONTACT.emails[1] || 'export@aspirinhealthcare.com', x, y + 132, maxWidth);
}

function getWhoDosageRoute(packType: PackType, generic: string): string {
  if (packType === 'vial-carton') return 'Powder for solution for injection · IM / IV use';
  if (packType === 'ampoule-box') return 'Solution for injection · IM / IV use';
  if (packType === 'lvp-bottle') return 'Intravenous infusion · Single-dose sterile container';
  if (packType === 'strip-4x4') return 'Effervescent tablets · Dissolve in water before oral use';
  if (packType === 'sachet-box') return 'Oral jelly · Single-dose sachet for oral use';
  if (packType === 'liquid-bottle') return 'Oral liquid / suspension · Shake well before use';
  if (packType === 'gummies-jar') return 'Oral chewable dosage form · Nutraceutical';
  if (packType === 'ortho-tray') return 'Sterile surgical implant · For professional use only';
  if (/capsule/i.test(generic)) return 'Hard gelatin capsules · Oral use';
  return 'Film-coated / oral solid tablets · Oral use';
}

/** Sharp portrait WHO-aligned carton front/back texture (up to 2048 x 2560, 4:5 ratio) */
function createPackTexture(
  brand: string,
  generic: string,
  pack: string,
  primary: string,
  accent: string,
  layout: LabelLayout,
  lang: string,
  packType: PackType,
  logoImg: HTMLImageElement | null,
  maxAnisotropy: number,
  texScale = 2
): THREE.CanvasTexture {
  const W = 1024;
  const H = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = W * texScale;
  canvas.height = H * texScale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(texScale, texScale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const navy = primary || '#0B2545';
  const teal = accent || '#0D9488';

  // Crisp matte-white laminated carton base
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  // Delicate architectural clinical border inset
  ctx.strokeStyle = 'rgba(11, 37, 69, 0.08)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Top header design system by layout
  if (layout === 'clinical-band') {
    ctx.fillStyle = navy;
    ctx.fillRect(0, 0, W, 172);
    ctx.fillStyle = GOLD_HEX;
    ctx.fillRect(0, 172, W, 10);
    ctx.fillStyle = teal;
    ctx.fillRect(0, 182, W, 24);
    ctx.fillStyle = navy;
    ctx.fillRect(0, H - 28, W, 28);
    ctx.fillStyle = GOLD_HEX;
    ctx.fillRect(0, H - 34, W, 6);
  } else if (layout === 'diagonal-split') {
    ctx.fillStyle = navy;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, 215);
    ctx.lineTo(0, 145);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = GOLD_HEX;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, 149);
    ctx.lineTo(W, 219);
    ctx.stroke();
    ctx.fillStyle = teal;
    ctx.beginPath();
    ctx.moveTo(0, H - 44);
    ctx.lineTo(W, H - 94);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
  } else if (layout === 'sterile-stripe') {
    ctx.fillStyle = navy;
    for (let x = 0; x < W; x += 52) {
      ctx.fillRect(x, 0, 26, 48);
    }
    ctx.fillStyle = teal;
    ctx.fillRect(0, 48, W, 18);
    ctx.fillStyle = GOLD_HEX;
    ctx.fillRect(0, 66, W, 6);
    ctx.fillStyle = navy;
    ctx.fillRect(0, H - 30, W, 30);
  } else {
    ctx.fillStyle = navy;
    ctx.fillRect(0, 0, W, 160);
    ctx.fillStyle = teal;
    ctx.fillRect(W - 62, 160, 62, H - 160);
    ctx.fillStyle = GOLD_HEX;
    ctx.fillRect(0, 160, W, 8);
  }

  // Header brand + regulatory code
  const headerDark = layout !== 'sterile-stripe';
  ctx.fillStyle = headerDark ? '#FFFFFF' : navy;
  ctx.font = '700 30px Inter, sans-serif';
  ctx.fillText('ASPIRIN HEALTHCARE', 60, headerDark ? 98 : 132);
  ctx.fillStyle = headerDark ? '#F1F5F9' : '#334155';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('WHO-GMP CERTIFIED EXPORT PACK', 60, headerDark ? 132 : 162);

  // Market tag on right
  ctx.fillStyle = headerDark ? 'rgba(255,255,255,0.16)' : 'rgba(11,37,69,0.08)';
  ctx.fillRect(W - 230, headerDark ? 64 : 104, 170, 52);
  ctx.strokeStyle = GOLD_HEX;
  ctx.lineWidth = 2;
  ctx.strokeRect(W - 230, headerDark ? 64 : 104, 170, 52);
  ctx.fillStyle = headerDark ? '#FFFFFF' : navy;
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText((lang || 'EXPORT').slice(0, 10), W - 145, headerDark ? 98 : 138);
  ctx.textAlign = 'left';

  const contentMaxW = layout === 'bilingual-tender' ? W - 170 : W - 120;

  // WHO INN specification line (NO Rx symbol per user & WHO export standards)
  ctx.fillStyle = teal;
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText('WHO-GMP QUALITY · INN GENERIC SPECIFICATION', 60, 276);

  // Subtle gold divider rule
  ctx.fillStyle = GOLD_HEX;
  ctx.fillRect(60, 298, contentMaxW, 3);

  // Generic name (INN) + USP/BP/Ph.Int. + strength
  ctx.fillStyle = navy;
  const genericStr = (generic || 'Cefixime Tablets USP 200 mg').trim();
  const gLines = drawWrappedLines(
    ctx,
    genericStr,
    60,
    360,
    58,
    3,
    contentMaxW,
    '700 52px Sora, sans-serif'
  );

  // Route & dosage form line directly beneath INN
  const routeY = 360 + gLines * 58 + 2;
  ctx.fillStyle = '#475569';
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText(getWhoDosageRoute(packType, genericStr), 60, routeY, contentMaxW);

  // Brand name (same size as generic name, UPPERCASE only)
  const brandY = routeY + 58;
  ctx.fillStyle = teal;
  const brandStr = (brand || 'GENERIC NAME').toUpperCase();
  const showBrand = brandStr !== genericStr.toUpperCase();
  if (showBrand) {
    drawWrappedLines(ctx, brandStr, 60, brandY, 58, 1, contentMaxW, '700 52px Sora, sans-serif');
  }

  // Pack size bar
  const badgeY = brandY + (showBrand ? 30 : -14);
  const packStr = pack || '10 x 10 Tablets';
  ctx.font = '700 26px Inter, sans-serif';
  const pillW = Math.min(contentMaxW, Math.max(350, ctx.measureText(packStr).width + 64));
  ctx.fillStyle = navy;
  ctx.fillRect(60, badgeY, pillW, 56);
  ctx.fillStyle = GOLD_HEX;
  ctx.fillRect(60, badgeY, 10, 56);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(packStr, 90, badgeY + 38, pillW - 44);

  // Thin rule before regulatory info block
  const infoTop = badgeY + 76;
  ctx.fillStyle = 'rgba(11, 37, 69, 0.12)';
  ctx.fillRect(60, infoTop, contentMaxW, 2);

  // Clean structured regulatory text block (sharp & correctly spelled)
  let rowY = infoTop + 34;
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 21px Inter, sans-serif';
  ctx.fillText('Composition:', 60, rowY);
  ctx.fillStyle = '#334155';
  const compLines = drawWrappedLines(
    ctx,
    `Each unit contains ${genericStr} (Pharmacopoeia grade excipients q.s.).`,
    208,
    rowY,
    28,
    2,
    contentMaxW - 148,
    '500 20px Inter, sans-serif'
  );

  rowY += Math.max(1, compLines) * 28 + 16;
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 21px Inter, sans-serif';
  ctx.fillText('Dosage:', 60, rowY);
  ctx.fillStyle = '#334155';
  ctx.font = '500 20px Inter, sans-serif';
  ctx.fillText('As directed by the physician.', 160, rowY);

  rowY += 32;
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 21px Inter, sans-serif';
  ctx.fillText('Storage:', 60, rowY);
  ctx.fillStyle = '#334155';
  ctx.font = '500 20px Inter, sans-serif';
  ctx.fillText('Store below 25°C in a dry place. Protect from light & moisture.', 160, rowY, contentMaxW - 100);

  // Batch / Mfg / Exp / Export / Lic grid box (WHO TRS 902 Annex 9 aligned)
  rowY += 26;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(60, rowY, contentMaxW, 112);
  ctx.strokeStyle = 'rgba(11, 37, 69, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, rowY, contentMaxW, 112);

  ctx.fillStyle = '#475569';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  const col2 = 60 + contentMaxW * 0.52;
  ctx.fillText('Batch No.: AH-2609', 82, rowY + 34);
  ctx.fillText('Mfg. Date: 12/2026', col2, rowY + 34);
  ctx.fillText('Exp. Date: 11/2029', 82, rowY + 66);
  ctx.fillText('Supply: Export Pack', col2, rowY + 66);
  ctx.fillStyle = navy;
  ctx.fillText('Mfg. Lic. No.: Per Approved Dossier', 82, rowY + 96);

  // WHO standard safety & dispensing notice (replaces India-specific Schedule H & Rx)
  rowY += 126;
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(60, rowY, contentMaxW, 74);
  ctx.fillStyle = navy;
  ctx.fillRect(60, rowY, 8, 74);
  ctx.font = '700 17px Inter, sans-serif';
  ctx.fillText('SAFETY & DISPENSING NOTICE', 84, rowY + 26);
  ctx.fillStyle = '#334155';
  ctx.font = '500 16px Inter, sans-serif';
  ctx.fillText(
    'Keep out of reach of children. Read the package leaflet carefully before use.',
    84,
    rowY + 48,
    contentMaxW - 36
  );
  ctx.fillText(
    'Dispensing status: As required by national regulatory authority.',
    84,
    rowY + 67,
    contentMaxW - 36
  );

  // Bottom manufacturer + barcode row
  const footY = Math.max(rowY + 86, H - 220);
  ctx.fillStyle = GOLD_HEX;
  ctx.fillRect(60, footY - 18, contentMaxW, 2);
  drawManufacturerBlock(ctx, logoImg, 60, footY + 6, contentMaxW - 290);
  drawBarcode(ctx, 60 + contentMaxW - 256, footY + 18, 246, 90);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.max(1, Math.min(16, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

/** Clean matching side panel texture for cartons so 3/4 angles look studio-real */
function createSidePanelTexture(
  brand: string,
  generic: string,
  pack: string,
  primary: string,
  accent: string,
  maxAnisotropy: number,
  texScale = 2
): THREE.CanvasTexture {
  const W = 512;
  const H = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = W * texScale;
  canvas.height = H * texScale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(texScale, texScale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const navy = primary || '#0B2545';
  const teal = accent || '#0D9488';

  ctx.fillStyle = navy;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = GOLD_HEX;
  ctx.fillRect(0, 172, W, 10);
  ctx.fillStyle = teal;
  ctx.fillRect(0, 182, W, 24);
  ctx.fillStyle = GOLD_HEX;
  ctx.fillRect(0, H - 34, W, 6);

  ctx.save();
  ctx.translate(W * 0.5, H * 0.54);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 42px Sora, sans-serif';
  ctx.fillText((generic || 'Formulation').slice(0, 32), 0, -34, 860);
  ctx.fillStyle = '#CCFBF1';
  ctx.font = '700 42px Sora, sans-serif';
  ctx.fillText((brand || 'BRAND').toUpperCase().slice(0, 32), 0, 14, 860);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 24px Inter, sans-serif';
  ctx.fillText(pack || 'Export Pack', 0, 52, 860);
  ctx.textAlign = 'left';
  ctx.restore();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ASPIRIN HEALTHCARE', W * 0.5, H - 86);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('WHO-GMP · KEEP DRY', W * 0.5, H - 56);
  ctx.textAlign = 'left';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.max(1, Math.min(16, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

/** Dedicated crisp wraparound vial label (up to 2048 x 1024) */
function createVialLabelTexture(
  brand: string,
  generic: string,
  pack: string,
  primary: string,
  accent: string,
  maxAnisotropy: number,
  texScale = 2
): THREE.CanvasTexture {
  const W = 1024;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W * texScale;
  canvas.height = H * texScale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(texScale, texScale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const navy = primary || '#0B2545';
  const teal = accent || '#0D9488';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = navy;
  ctx.fillRect(0, 0, W, 94);
  ctx.fillStyle = GOLD_HEX;
  ctx.fillRect(0, 94, W, 8);
  ctx.fillStyle = teal;
  ctx.fillRect(0, 102, W, 16);
  ctx.fillStyle = navy;
  ctx.fillRect(0, H - 34, W, 34);

  // Repeat neatly centered on front-facing half (x: 180..844) so it reads straight-on (NO Rx)
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px Inter, sans-serif';
  ctx.fillText('STERILE INJECTION · IM / IV USE', 180, 60);

  ctx.fillStyle = navy;
  const gLines = drawWrappedLines(
    ctx,
    generic || 'Sterile Injection USP',
    180,
    174,
    52,
    2,
    660,
    '700 44px Sora, sans-serif'
  );
  ctx.fillStyle = teal;
  ctx.font = '700 44px Sora, sans-serif';
  ctx.fillText((brand || 'GENERIC').toUpperCase(), 180, 174 + gLines * 52 + 12, 660);

  ctx.fillStyle = '#334155';
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText(`Pack: ${pack || 'Single Vial'}  ·  Single-Dose Vial`, 180, 366);
  ctx.font = '500 19px "JetBrains Mono", monospace';
  ctx.fillText('Batch: AH-2609   Mfg: 12/2026   Exp: 11/2029', 180, 404);
  ctx.fillStyle = '#0F172A';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText('Keep out of reach of children. Read leaflet before use.', 180, 442);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText('ASPIRIN HEALTHCARE · Vadodara, India · export@aspirinhealthcare.com', 180, H - 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.max(1, Math.min(16, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

function createStudioShadowTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 122);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
  grad.addColorStop(0.52, 'rgba(15, 23, 42, 0.08)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

/** Soft fading glossy white studio floor disc (no hard floating square edge!) */
function createStudioFloorAlphaTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(256, 256, 60, 256, 256, 250);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.68, 'rgba(255,255,255,0.88)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

function createSachetTexture(
  brand: string,
  generic: string,
  pack: string,
  primary: string,
  accent: string,
  lang: string,
  maxAnisotropy: number,
  texScale = 2
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024 * texScale;
  canvas.height = 512 * texScale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(texScale, texScale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const primaryVivid = primary || '#B91C1C';
  const accentVivid = accent || '#EAB308';

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, primaryVivid);
  grad.addColorStop(0.58, primaryVivid);
  grad.addColorStop(0.84, accentVivid);
  grad.addColorStop(1, '#FDE047');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = 'rgba(255,255,255,0.24)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 984, 472);

  const singleDose = /5\s*gm|5\s*g/i.test(pack) ? '5 gm Single Dose Sachet' : 'Single Dose Sachet';
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = 'bold 26px monospace';
  ctx.fillText(singleDose, 54, 72);
  ctx.textAlign = 'right';
  ctx.fillText((lang || 'EXPORT').slice(0, 10), 970, 72);
  ctx.textAlign = 'left';

  const brandStr = (brand || 'PRODUCT').toUpperCase();
  const gText = generic || 'Oral Jelly Formulation';
  let sharedSize = 48;
  ctx.font = `700 ${sharedSize}px Sora, sans-serif`;
  while (
    sharedSize > 26 &&
    (ctx.measureText(brandStr).width > 900 || ctx.measureText(gText).width > 620)
  ) {
    sharedSize -= 2;
    ctx.font = `700 ${sharedSize}px Sora, sans-serif`;
  }
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.fillText(brandStr, 58, 194);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(brandStr, 54, 190);

  ctx.fillStyle = '#0B3A8C';
  ctx.fillRect(54, 224, 656, 76);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${sharedSize}px Sora, sans-serif`;
  ctx.fillText(gText, 72, 262 + sharedSize * 0.34, 620);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fillRect(728, 232, 242, 68);
  ctx.fillStyle = '#FDE047';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ORAL SACHET', 849, 276);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#0F2B5C';
  ctx.font = 'bold 34px Sora, sans-serif';
  ctx.fillText('ASPIRIN', 54, 412);
  ctx.fillStyle = '#15803D';
  ctx.font = '600 19px Inter, sans-serif';
  ctx.fillText('HEALTHCARE', 56, 440);

  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('WHO-GMP · TEAR TO OPEN ▸', 966, 430);
  ctx.textAlign = 'left';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.max(1, Math.min(16, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

function createSachetCrimpBumpTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#606060';
  ctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 8) {
    ctx.fillStyle = '#d8d8d8';
    ctx.fillRect(x, 0, 3, 128);
    ctx.fillStyle = '#2c2c2c';
    ctx.fillRect(x + 4, 0, 2, 128);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 2);
  t.needsUpdate = true;
  return t;
}

/** Shared fine paperboard fibre bump texture for satin pharma cartons (linear data map). */
function createPaperboardBumpTex(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    const px = (i / 4) % size;
    const py = Math.floor(i / 4 / size);
    const grain = Math.sin(px * 0.45) * 4 + Math.cos(py * 0.12) * 3;
    const v = Math.max(0, Math.min(255, Math.round(128 + (rand() - 0.5) * 30 + grain)));
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.needsUpdate = true;
  return t;
}

/** Shared brushed aluminium + knurled heat-seal bump pattern for blister foils (linear data map). */
function createBlisterHeatSealBumpTex(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal brushed aluminium streaks
  let seed = 9187;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < size; y += 2) {
    const tone = Math.round(120 + (rand() - 0.5) * 32);
    ctx.fillStyle = `rgb(${tone},${tone},${tone})`;
    ctx.fillRect(0, y, size, 1);
  }

  // Fine diamond crosshatch heat-seal embossing
  ctx.strokeStyle = 'rgba(225,225,225,0.42)';
  ctx.lineWidth = 1.2;
  const step = 12;
  for (let i = -size; i < size * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + size, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
  }

  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 1.5);
  t.needsUpdate = true;
  return t;
}

/** Tight rectangular ambient-occlusion contact texture for cartons resting flush on floor. */
function createRectAoTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 128);
  const grad = ctx.createRadialGradient(128, 64, 18, 128, 64, 122);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.14)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

function createSachetPillowGeo(width: number, depth: number, height: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, depth, 28, 18);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const nx = x / (width * 0.5);
    const nz = z / (depth * 0.5);
    const dome = Math.pow(Math.max(0, 1 - nx * nx) * Math.max(0, 1 - nz * nz), 0.58);
    pos.setY(i, dome * height);
  }
  geo.computeVertexNormals();
  return geo;
}

function createAmpouleGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.11, 0.0),
    new THREE.Vector2(0.145, 0.04),
    new THREE.Vector2(0.145, 0.56),
    new THREE.Vector2(0.115, 0.68),
    new THREE.Vector2(0.052, 0.78),
    new THREE.Vector2(0.052, 0.85),
    new THREE.Vector2(0.088, 0.96),
    new THREE.Vector2(0.072, 1.09),
    new THREE.Vector2(0.018, 1.24),
    new THREE.Vector2(0.0, 1.27),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

/** Realistic borosilicate glass vial profile — bottom sits EXACTLY at y = 0 */
function createVialGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.35, 0.0),
    new THREE.Vector2(0.415, 0.045),
    new THREE.Vector2(0.42, 0.09),
    new THREE.Vector2(0.42, 0.98),
    new THREE.Vector2(0.39, 1.08),
    new THREE.Vector2(0.26, 1.22),
    new THREE.Vector2(0.215, 1.26),
    new THREE.Vector2(0.215, 1.38),
    new THREE.Vector2(0.275, 1.41),
    new THREE.Vector2(0.275, 1.49),
    new THREE.Vector2(0.17, 1.49),
  ];
  return new THREE.LatheGeometry(pts, 44);
}

function createLvpBottleGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.52, 0.0),
    new THREE.Vector2(0.62, 0.09),
    new THREE.Vector2(0.62, 0.65),
    new THREE.Vector2(0.56, 0.88),
    new THREE.Vector2(0.61, 1.12),
    new THREE.Vector2(0.58, 1.42),
    new THREE.Vector2(0.36, 1.62),
    new THREE.Vector2(0.26, 1.74),
    new THREE.Vector2(0.26, 1.88),
    new THREE.Vector2(0.0, 1.88),
  ];
  return new THREE.LatheGeometry(pts, 36);
}

function createSyrupBottleGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.4, 0.0),
    new THREE.Vector2(0.47, 0.07),
    new THREE.Vector2(0.47, 1.24),
    new THREE.Vector2(0.42, 1.38),
    new THREE.Vector2(0.22, 1.54),
    new THREE.Vector2(0.22, 1.74),
    new THREE.Vector2(0.0, 1.74),
  ];
  return new THREE.LatheGeometry(pts, 36);
}

function createJarGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.76, 0.0),
    new THREE.Vector2(0.84, 0.1),
    new THREE.Vector2(0.84, 1.38),
    new THREE.Vector2(0.78, 1.52),
    new THREE.Vector2(0.68, 1.6),
    new THREE.Vector2(0.68, 1.76),
    new THREE.Vector2(0.0, 1.76),
  ];
  return new THREE.LatheGeometry(pts, 36);
}

function addShadowDisc(
  parent: THREE.Group,
  shadowTex: THREE.CanvasTexture,
  x: number,
  z: number,
  rx: number,
  rz: number,
  opacity = 0.56
) {
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(1, 32),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity, depthWrite: false })
  );
  disc.rotation.x = -Math.PI / 2;
  disc.scale.set(rx, rz, 1);
  disc.position.set(x, GROUND_Y + 0.002, z);
  disc.renderOrder = 0;
  parent.add(disc);
}

function addRectContactAo(
  parent: THREE.Group,
  aoTex: THREE.CanvasTexture,
  x: number,
  z: number,
  w: number,
  d: number,
  rotY: number,
  opacity = 0.72
) {
  const strip = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 1.24, d * 1.38),
    new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, opacity, depthWrite: false })
  );
  strip.rotation.x = -Math.PI / 2;
  strip.rotation.z = -rotY;
  strip.position.set(x, GROUND_Y + 0.003, z);
  strip.renderOrder = 0;
  parent.add(strip);
}

/**
 * Shared rounded-edge pharma carton with exact-UV label planes (zero warping),
 * subtle fold creases, top tuck end flap, and thumb-cut notch.
 */
function createCartonMesh(
  w: number,
  h: number,
  d: number,
  frontMat: THREE.Material,
  sideMat: THREE.Material,
  topMat: THREE.Material,
  castShadow = true
): THREE.Group {
  const group = new THREE.Group();
  const radius = Math.min(0.032, Math.min(w, h, d) * 0.08);
  const bodyGeo = new RoundedBoxGeometry(w, h, d, 3, radius);
  const body = new THREE.Mesh(bodyGeo, topMat);
  body.castShadow = castShadow;
  body.receiveShadow = true;
  group.add(body);

  // Inset crisp exact-UV artwork panels onto rounded carton faces (zero stretched corners)
  const inset = radius * 1.15;
  const frontGeo = new THREE.PlaneGeometry(Math.max(0.1, w - inset), Math.max(0.1, h - inset));
  const sideGeo = new THREE.PlaneGeometry(Math.max(0.1, d - inset), Math.max(0.1, h - inset));

  const frontPanel = new THREE.Mesh(frontGeo, frontMat);
  frontPanel.position.z = d * 0.5 + 0.0012;
  frontPanel.receiveShadow = true;

  const backPanel = new THREE.Mesh(frontGeo, frontMat);
  backPanel.position.z = -d * 0.5 - 0.0012;
  backPanel.rotation.y = Math.PI;
  backPanel.receiveShadow = true;

  const rightPanel = new THREE.Mesh(sideGeo, sideMat);
  rightPanel.position.x = w * 0.5 + 0.0012;
  rightPanel.rotation.y = Math.PI / 2;
  rightPanel.receiveShadow = true;

  const leftPanel = new THREE.Mesh(sideGeo, sideMat);
  leftPanel.position.x = -w * 0.5 - 0.0012;
  leftPanel.rotation.y = -Math.PI / 2;
  leftPanel.receiveShadow = true;

  group.add(frontPanel, backPanel, rightPanel, leftPanel);

  // Subtle top tuck-in flap, fold hinge creases & thumb-cut seam
  const creaseMat = new THREE.MeshBasicMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });

  // Top tuck lid seam sitting slightly above upper bevel
  const topFlapGeo = new THREE.PlaneGeometry(w - radius * 2.2, d - radius * 2.2);
  const topFlap = new THREE.Mesh(topFlapGeo, topMat);
  topFlap.rotation.x = -Math.PI / 2;
  topFlap.position.y = h * 0.5 + 0.002;
  topFlap.receiveShadow = true;
  group.add(topFlap);

  const seamFront = new THREE.Mesh(new THREE.PlaneGeometry(w - radius * 1.4, 0.008), creaseMat);
  seamFront.position.set(0, h * 0.5 - radius * 0.85, d * 0.5 + 0.002);
  const seamBottom = new THREE.Mesh(new THREE.PlaneGeometry(w - radius * 1.4, 0.008), creaseMat);
  seamBottom.position.set(0, -h * 0.5 + radius * 0.85, d * 0.5 + 0.002);
  const seamLeftTop = new THREE.Mesh(new THREE.PlaneGeometry(d - radius * 1.4, 0.007), creaseMat);
  seamLeftTop.rotation.y = -Math.PI / 2;
  seamLeftTop.position.set(-w * 0.5 - 0.002, h * 0.5 - radius * 0.85, 0);
  const seamRightTop = new THREE.Mesh(new THREE.PlaneGeometry(d - radius * 1.4, 0.007), creaseMat);
  seamRightTop.rotation.y = Math.PI / 2;
  seamRightTop.position.set(w * 0.5 + 0.002, h * 0.5 - radius * 0.85, 0);

  // Subtle top hinge fold line + front thumb notch curve
  const hingeLine = new THREE.Mesh(new THREE.PlaneGeometry(w - radius * 1.8, 0.008), creaseMat);
  hingeLine.rotation.x = -Math.PI / 2;
  hingeLine.position.set(0, h * 0.5 + 0.003, -d * 0.5 + radius * 0.9);
  const notchArc = new THREE.Mesh(
    new THREE.RingGeometry(0.055, 0.068, 18, 1, 0, Math.PI),
    creaseMat
  );
  notchArc.rotation.x = -Math.PI / 2;
  notchArc.rotation.z = Math.PI;
  notchArc.position.set(0, h * 0.5 + 0.0035, d * 0.5 - radius * 0.8);

  group.add(seamFront, seamBottom, seamLeftTop, seamRightTop, hingeLine, notchArc);
  return group;
}

/** Shared rounded-rectangle extruded geometry lying flat on XZ plane with bottom strictly at y = 0. */
function createRoundedCardGeo(w: number, d: number, thickness: number, cornerR: number): THREE.ExtrudeGeometry {
  const hw = w * 0.5;
  const hd = d * 0.5;
  const r = Math.min(cornerR, hw * 0.45, hd * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const bevel = Math.min(0.007, thickness * 0.28);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.006, thickness - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeBoundingBox();
  if (geo.boundingBox) {
    geo.translate(0, -geo.boundingBox.min.y, 0);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Realistic bevelled film-coated oval tablet with optional score line (bottom rests cleanly on y = 0). */
function createOvalTablet(
  mat: THREE.Material,
  scale = 1,
  hasScoreLine = false
): THREE.Group {
  const g = new THREE.Group();
  const rx = 0.145 * scale;
  const rz = 0.088 * scale;
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, rx, rz, 0, Math.PI * 2, false, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022 * scale,
    bevelEnabled: true,
    bevelThickness: 0.024 * scale,
    bevelSize: 0.018 * scale,
    bevelSegments: 4,
    curveSegments: 20,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeBoundingBox();
  if (geo.boundingBox) {
    geo.translate(0, -geo.boundingBox.min.y, 0);
  }
  geo.computeVertexNormals();

  const body = new THREE.Mesh(geo, mat);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  if (hasScoreLine) {
    const score = new THREE.Mesh(
      new THREE.BoxGeometry(0.006 * scale, 0.005 * scale, rz * 1.46),
      new THREE.MeshBasicMaterial({
        color: 0x0f172a,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      })
    );
    score.position.y = (0.022 + 0.048) * scale;
    g.add(score);
  }
  return g;
}

/** Realistic two-tone hard gelatin capsule (horizontal along X, clean center seam) */
function createTwoToneCapsule(
  capColor: THREE.Color,
  bodyColor: THREE.Color,
  scale = 1
): THREE.Group {
  const g = new THREE.Group();
  const r = 0.056 * scale;
  const halfLen = 0.088 * scale;

  const capMat = new THREE.MeshPhysicalMaterial({
    color: capColor,
    roughness: 0.16,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: bodyColor,
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const leftCyl = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, halfLen, 20), capMat);
  leftCyl.rotation.z = Math.PI / 2;
  leftCyl.position.x = -halfLen * 0.48;

  const leftDome = new THREE.Mesh(new THREE.SphereGeometry(r * 1.04, 20, 14), capMat);
  leftDome.position.x = -halfLen * 0.96;

  const rightCyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, halfLen * 1.06, 20), bodyMat);
  rightCyl.rotation.z = Math.PI / 2;
  rightCyl.position.x = halfLen * 0.46;

  const rightDome = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), bodyMat);
  rightDome.position.x = halfLen * 0.98;

  g.add(leftCyl, leftDome, rightCyl, rightDome);
  return g;
}

/** Realistic multi-part clear glass injection vial — base sits EXACTLY at y = 0 */
function createInjectionVialGroup(
  labelMat: THREE.Material,
  clearGlassMat: THREE.Material,
  lyoCakeMat: THREE.Material,
  rubberMat: THREE.Material,
  aluCrimpMat: THREE.Material,
  capMat: THREE.Material,
  exploded: boolean
): THREE.Group {
  const vial = new THREE.Group();

  // Thick glass heel inside bottom for authentic borosilicate weight
  const glassBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.36, 0.065, 36),
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.06,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.65,
    })
  );
  glassBase.position.y = 0.036;

  // Lyophilized sterile powder cake inside vial
  const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.368, 0.364, 0.38, 32), lyoCakeMat);
  cake.position.y = 0.26;

  // Subtle meniscus rim highlight above cake
  const cakeTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.366, 0.366, 0.018, 32),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.0 })
  );
  cakeTop.position.y = 0.452;

  // Clear borosilicate outer shell
  const glass = new THREE.Mesh(createVialGeo(), clearGlassMat);
  glass.renderOrder = 3;

  // Printed wraparound label cleanly seated around cylinder body
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.425, 0.425, 0.72, 44, 1, true),
    labelMat
  );
  label.position.y = 0.56;
  // Rotate so centered artwork faces +Z camera directly
  label.rotation.y = Math.PI;
  label.renderOrder = 4;

  // Grey bromobutyl rubber stopper
  const stopperLift = exploded ? 0.14 : 0;
  const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.185, 0.15, 28), rubberMat);
  stopper.position.y = 1.44 + stopperLift;

  // Brushed aluminium crimp seal (sits cleanly over lip)
  const crimpLift = exploded ? 0.2 : 0;
  const crimp = new THREE.Mesh(new THREE.CylinderGeometry(0.288, 0.288, 0.18, 36), aluCrimpMat);
  crimp.position.y = 1.46 + crimpLift;
  const crimpSkirt = new THREE.Mesh(new THREE.TorusGeometry(0.262, 0.018, 12, 36), aluCrimpMat);
  crimpSkirt.rotation.x = Math.PI / 2;
  crimpSkirt.position.y = 1.375 + crimpLift;

  // Coloured flip-off top disc
  const capLift = exploded ? 0.42 : 0;
  const flipCap = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.278, 0.088, 36), capMat);
  flipCap.position.y = 1.59 + capLift;
  const flipRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.258, 0.01, 10, 36),
    new THREE.MeshStandardMaterial({ color: GOLD_HEX, roughness: 0.24, metalness: 0.9 })
  );
  flipRim.rotation.x = Math.PI / 2;
  flipRim.position.y = 1.55 + capLift;

  vial.add(glassBase, cake, cakeTop, glass, label, stopper, crimp, crimpSkirt, flipCap, flipRim);
  return vial;
}

/** Brushed aluminium blister strip with rounded corners, visible thickness, heat-seal pattern & clear PVC domes */
function createTabletBlisterStrip(
  foilMat: THREE.Material,
  pvcDomeMat: THREE.Material,
  tabletMat: THREE.Material,
  cfg: BlisterConfig,
  hasScoreLine: boolean
): THREE.Group {
  const { cols, rows, w, d, tabletScale, domeR, domeScale, addPerfLines } = cfg;
  const b = new THREE.Group();
  const sheetThickness = 0.032;

  const baseGeo = createRoundedCardGeo(w, d, sheetThickness, 0.075);
  const base = new THREE.Mesh(baseGeo, foilMat);
  base.castShadow = true;
  base.receiveShadow = true;
  b.add(base);

  // Subtle unprinted perforated score lines between cavities on 24-tab and 6-tab strips
  if (addPerfLines) {
    const scoreMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.65,
      metalness: 0.25,
    });
    const xStep = w / cols;
    const zStep = d / rows;
    for (let c = 1; c < cols; c++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.004, d * 0.92), scoreMat);
      line.position.set(-w * 0.5 + c * xStep, sheetThickness + 0.001, 0);
      b.add(line);
    }
    for (let r = 1; r < rows; r++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.004, 0.006), scoreMat);
      line.position.set(0, sheetThickness + 0.001, -d * 0.5 + r * zStep);
      b.add(line);
    }
  }

  const xSpan = cols >= 8 ? w * 0.82 : cols <= 3 ? w * 0.64 : w * 0.74;
  const zSpan = rows >= 3 ? d * 0.62 : rows === 2 ? d * 0.48 : 0;
  const domeGeo = new THREE.SphereGeometry(domeR, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const collarGeo = new THREE.TorusGeometry(domeR * 0.96, 0.006, 8, 20);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.32,
    metalness: 0.55,
    envMapIntensity: 0.4,
  });

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = cols > 1 ? -xSpan * 0.5 + (c / (cols - 1)) * xSpan : 0;
      const z = rows > 1 ? -zSpan * 0.5 + (r / (rows - 1)) * zSpan : 0;

      const tab = createOvalTablet(tabletMat, tabletScale * 0.82, hasScoreLine);
      tab.position.set(x, sheetThickness + 0.002, z);
      tab.rotation.y = Math.PI * 0.5;
      b.add(tab);

      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.rotation.x = Math.PI / 2;
      collar.scale.set(domeScale[0], domeScale[2], 1);
      collar.position.set(x, sheetThickness + 0.003, z);
      b.add(collar);

      const dome = new THREE.Mesh(domeGeo, pvcDomeMat);
      dome.scale.set(domeScale[0], domeScale[1], domeScale[2]);
      dome.position.set(x, sheetThickness + 0.001, z);
      dome.renderOrder = 4;
      b.add(dome);
    }
  }
  return b;
}

/** Transparent PVC blister strip with two-tone hard gelatin capsules */
function createCapsuleBlisterStrip(
  foilMat: THREE.Material,
  pvcDomeMat: THREE.Material,
  primaryColor: THREE.Color,
  accentColor: THREE.Color,
  w = 1.56,
  d = 0.8
): THREE.Group {
  const b = new THREE.Group();
  // Thin silver backing sheet under transparent PVC card
  const backing = new THREE.Mesh(new THREE.BoxGeometry(w, 0.018, d), foilMat);
  backing.position.y = 0.009;
  b.add(backing);

  const pvcBase = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.99, 0.014, d * 0.99),
    new THREE.MeshPhysicalMaterial({
      color: 0xf0f9ff,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );
  pvcBase.position.y = 0.025;
  b.add(pvcBase);

  const cols = 5;
  const rows = 2;
  const xSpan = w * 0.74;
  const zSpan = d * 0.46;
  const domeGeo = new THREE.SphereGeometry(0.095, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = cols > 1 ? -xSpan * 0.5 + (c / (cols - 1)) * xSpan : 0;
      const z = rows > 1 ? -zSpan * 0.5 + (r / (rows - 1)) * zSpan : 0;

      const cap = createTwoToneCapsule(primaryColor, accentColor, 0.82);
      cap.position.set(x, 0.068, z);
      cap.rotation.y = Math.PI * 0.5;
      b.add(cap);

      const dome = new THREE.Mesh(domeGeo, pvcDomeMat);
      dome.scale.set(0.76, 1.0, 1.66);
      dome.position.set(x, 0.025, z);
      dome.renderOrder = 4;
      b.add(dome);
    }
  }
  return b;
}

function build3DProductMesh(
  packType: PackType,
  pack: string,
  generic: string,
  tex: THREE.CanvasTexture,
  sideTex: THREE.CanvasTexture,
  vialLabelTex: THREE.CanvasTexture | null,
  sachetTex: THREE.CanvasTexture | null,
  crimpBumpTex: THREE.CanvasTexture,
  paperboardBumpTex: THREE.CanvasTexture,
  blisterSealBumpTex: THREE.CanvasTexture,
  shadowTex: THREE.CanvasTexture,
  rectAoTex: THREE.CanvasTexture,
  floorAlphaTex: THREE.CanvasTexture,
  primaryHex: string,
  accentHex: string,
  exploded: boolean,
  isSoftwareGl: boolean
): { wrapper: THREE.Group; subject: THREE.Group } {
  const wrapper = new THREE.Group();
  const group = new THREE.Group(); // subject meshes only (measured by camera auto-framer)
  const shadowsGroup = new THREE.Group();
  wrapper.add(shadowsGroup, group);

  const primaryColor = new THREE.Color(primaryHex || '#0B2545');
  const accentColor = new THREE.Color(accentHex || '#0D9488');
  const hasScoreLine = shouldTabletHaveScoreLine(generic);

  // Satin light-grey/white studio sweep veil (allows subtle faint floor reflection underneath)
  const floorDisc = new THREE.Mesh(
    new THREE.CircleGeometry(4.2, 64),
    new THREE.MeshStandardMaterial({
      color: 0xf7f8fa,
      roughness: 0.72,
      metalness: 0.0,
      envMapIntensity: 0.14,
      alphaMap: floorAlphaTex,
      transparent: true,
      opacity: isSoftwareGl ? 0.96 : 0.86,
      depthWrite: false,
    })
  );
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.position.y = GROUND_Y;
  floorDisc.renderOrder = -2;
  shadowsGroup.add(floorDisc);

  // Soft shadow receiver plane for directional key light (desktop/mobile GPU)
  if (!isSoftwareGl) {
    const shadowCatcher = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.14, depthWrite: false })
    );
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.position.y = GROUND_Y + 0.001;
    shadowCatcher.receiveShadow = true;
    shadowCatcher.renderOrder = -1;
    shadowsGroup.add(shadowCatcher);
  }

  // Shared satin paperboard carton materials (fine fibre bump, glare-free readability)
  const boxMat = new THREE.MeshPhysicalMaterial({
    map: tex,
    bumpMap: paperboardBumpTex,
    bumpScale: 0.004,
    roughness: 0.68,
    metalness: 0.0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.52,
    envMapIntensity: 0.2,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const sideMat = new THREE.MeshPhysicalMaterial({
    map: sideTex,
    bumpMap: paperboardBumpTex,
    bumpScale: 0.004,
    roughness: 0.66,
    metalness: 0.0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.5,
    envMapIntensity: 0.2,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const topMat = new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    bumpMap: paperboardBumpTex,
    bumpScale: 0.0045,
    roughness: 0.64,
    metalness: 0.0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.48,
    envMapIntensity: 0.22,
  });
  const vialLabelMat = new THREE.MeshStandardMaterial({
    map: vialLabelTex || tex,
    bumpMap: paperboardBumpTex,
    bumpScale: 0.0025,
    roughness: 0.72,
    metalness: 0.0,
    envMapIntensity: 0.18,
  });
  const clearGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.09,
    metalness: 0.0,
    clearcoat: 0.72,
    clearcoatRoughness: 0.1,
    reflectivity: 0.65,
    envMapIntensity: 0.65,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });
  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x92400e,
    roughness: 0.14,
    metalness: 0.02,
    clearcoat: 0.6,
    clearcoatRoughness: 0.14,
    envMapIntensity: 0.55,
    transparent: true,
    opacity: 0.86,
  });
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.12,
    metalness: 0.0,
    clearcoat: 0.45,
    envMapIntensity: 0.4,
    transparent: true,
    opacity: 0.68,
  });
  const lyoCakeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0.0,
    envMapIntensity: 0.15,
  });
  const capMat = new THREE.MeshPhysicalMaterial({
    color: accentColor,
    roughness: 0.34,
    metalness: 0.06,
    clearcoat: 0.45,
    envMapIntensity: 0.45,
  });
  const aluCrimpMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    bumpMap: blisterSealBumpTex,
    bumpScale: 0.0025,
    roughness: 0.28,
    metalness: 0.82,
    envMapIntensity: 0.68,
  });
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: 0.2,
  });
  const foilMat = new THREE.MeshStandardMaterial({
    color: 0xdce2ea,
    bumpMap: blisterSealBumpTex,
    bumpScale: 0.008,
    roughness: 0.34,
    metalness: 0.72,
    envMapIntensity: 0.58,
  });
  const pvcDomeMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.09,
    clearcoat: 0.78,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.58,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const tabletWhiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.0,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.35,
  });
  const tabletAccentMat = new THREE.MeshPhysicalMaterial({
    color: accentColor,
    roughness: 0.28,
    metalness: 0.0,
    clearcoat: 0.56,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.36,
  });
  const trayMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.6,
    metalness: 0.02,
    envMapIntensity: 0.22,
  });

  if (packType === 'strip-4x4') {
    // Authentic 4 x 4 Effervescent Foil Strip Pouch Presentation (matching real Paracetamol Effervescent 500 mg pack)
    const cW = 2.02;
    const cH = 1.68;
    const cD = 0.72;
    const carton = createCartonMesh(cW, cH, cD, boxMat, sideMat, topMat, !isSoftwareGl);
    carton.position.set(0, GROUND_Y + cH * 0.5, exploded ? -0.82 : -0.5);
    carton.rotation.y = 0.14;
    group.add(carton);
    addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, cW, cD, carton.rotation.y, 0.72);
    addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 1.42, 0.72, 0.5);

    const foilPouchMat = new THREE.MeshStandardMaterial({
      color: 0xdce2e8,
      roughness: 0.36,
      metalness: 0.66,
      envMapIntensity: 0.52,
      bumpMap: crimpBumpTex,
      bumpScale: 0.02,
    });
    const foilPrintMat = new THREE.MeshStandardMaterial({
      map: vialLabelTex || tex,
      roughness: 0.76,
      metalness: 0.12,
      envMapIntensity: 0.22,
    });
    const perfLineMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.65,
      metalness: 0.25,
    });
    const pocketDiscMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.32,
      metalness: 0.68,
      envMapIntensity: 0.5,
    });

    // Builds one crisp 2x2 foil strip pouch sheet holding 4 large flat round effervescent tablets
    const createEffervescentSheet = () => {
      const sheet = new THREE.Group();
      const sW = 1.56;
      const sD = 1.18;
      const base = new THREE.Mesh(new THREE.BoxGeometry(sW, 0.022, sD), foilPouchMat);
      sheet.add(base);

      // Perforation cross-seam dividing the 4 individual square foil pockets
      const vPerf = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.032, sD + 0.004), perfLineMat);
      const hPerf = new THREE.Mesh(new THREE.BoxGeometry(sW + 0.004, 0.032, 0.018), perfLineMat);
      sheet.add(vPerf, hPerf);

      // 4 raised circular foil pockets (2 x 2 = 4 effervescent tablets per sheet)
      const xs = [-sW * 0.25, sW * 0.25];
      const zs = [-sD * 0.25, sD * 0.25];
      const pocketGeo = new THREE.CylinderGeometry(0.205, 0.225, 0.068, 32);
      const labelGeo = new THREE.PlaneGeometry(sW * 0.42, sD * 0.14);

      xs.forEach((px) => {
        zs.forEach((pz) => {
          const pocket = new THREE.Mesh(pocketGeo, pocketDiscMat);
          pocket.position.set(px, 0.036, pz);
          sheet.add(pocket);

          const microLabel = new THREE.Mesh(labelGeo, foilPrintMat);
          microLabel.rotation.x = -Math.PI / 2;
          microLabel.position.set(px, 0.072, pz - 0.01);
          sheet.add(microLabel);
        });
      });
      return sheet;
    };

    if (exploded) {
      // Fan all 4 individual 4-tablet foil strip sheets (4 x 4 = 16 tablets total)
      const positions = [
        { x: -1.32, y: GROUND_Y + 0.26, z: 0.48, rx: 0.42, ry: 0.18 },
        { x: -0.44, y: GROUND_Y + 0.22, z: 0.72, rx: 0.36, ry: 0.06 },
        { x: 0.44, y: GROUND_Y + 0.22, z: 0.72, rx: 0.36, ry: -0.06 },
        { x: 1.32, y: GROUND_Y + 0.26, z: 0.48, rx: 0.42, ry: -0.18 },
      ];
      positions.forEach((p) => {
        const sh = createEffervescentSheet();
        sh.scale.setScalar(0.56);
        sh.position.set(p.x, p.y, p.z);
        sh.rotation.set(p.rx, p.ry, 0);
        seatOnFloor(sh, GROUND_Y);
        group.add(sh);
        addShadowDisc(shadowsGroup, shadowTex, p.x, p.z, 0.54, 0.42, 0.46);
      });
    } else {
      // Front hero 4-tablet square foil pouch + subtle second strip edge peeked underneath
      const backStrip = createEffervescentSheet();
      backStrip.scale.setScalar(0.92);
      backStrip.position.set(0.18, GROUND_Y + 0.21, 0.32);
      backStrip.rotation.set(0.42, -0.06, 0.02);
      seatOnFloor(backStrip, GROUND_Y);
      group.add(backStrip);

      const frontStrip = createEffervescentSheet();
      frontStrip.scale.setScalar(0.94);
      frontStrip.position.set(-0.08, GROUND_Y + 0.26, 0.62);
      frontStrip.rotation.set(0.44, 0.08, -0.01);
      seatOnFloor(frontStrip, GROUND_Y);
      group.add(frontStrip);
      addShadowDisc(shadowsGroup, shadowTex, 0.04, 0.52, 1.05, 0.72, 0.52);
    }
  } else if (packType === 'vial-carton') {
    // FIXED ZERO-CLIPPING, ZERO-FLOATING INJECTION PRESENTATION
    const cW = 1.18;
    const cH = 2.08;
    const cD = 1.02;
    const gap = exploded ? 0.68 : 0.36;
    const vialRadius = 0.42;

    const cartonX = -((cW + gap + vialRadius * 2) * 0.5) + cW * 0.5;
    const vialX = cartonX + cW * 0.5 + gap + vialRadius;

    const carton = createCartonMesh(cW, cH, cD, boxMat, sideMat, topMat, !isSoftwareGl);
    carton.position.set(cartonX, GROUND_Y + cH * 0.5, -0.14);
    carton.rotation.y = 0.16;
    group.add(carton);
    addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, cW, cD, carton.rotation.y, 0.72);
    addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 0.96, 0.82, 0.5);

    const vial = createInjectionVialGroup(
      vialLabelMat,
      clearGlassMat,
      lyoCakeMat,
      rubberMat,
      aluCrimpMat,
      capMat,
      exploded
    );
    vial.position.set(vialX, GROUND_Y, 0.18);
    seatOnFloor(vial, GROUND_Y);
    group.add(vial);
    addShadowDisc(shadowsGroup, shadowTex, vial.position.x, vial.position.z, 0.56, 0.54, 0.58);
  } else if (packType === 'carton-blister') {
    const blisterCfg = getBlisterConfig(pack, generic);
    const cW = 1.88;
    const cH = 1.56;
    const cD = 0.68;
    const carton = createCartonMesh(cW, cH, cD, boxMat, sideMat, topMat, !isSoftwareGl);
    carton.position.set(
      0,
      GROUND_Y + cH * 0.5,
      (exploded ? -0.68 : -0.46) - blisterCfg.blisterZOffset
    );
    carton.rotation.y = 0.18;
    group.add(carton);
    addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, cW, cD, carton.rotation.y, 0.74);
    addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 1.32, 0.68, 0.5);

    const blister = createTabletBlisterStrip(
      foilMat,
      pvcDomeMat,
      tabletAccentMat,
      blisterCfg,
      hasScoreLine
    );
    blister.position.set(
      -0.08,
      GROUND_Y,
      (exploded ? 0.88 : 0.48) + blisterCfg.blisterZOffset
    );
    blister.rotation.set(0.28, -0.06, 0);
    seatOnFloor(blister, GROUND_Y);
    group.add(blister);
    addRectContactAo(
      shadowsGroup,
      rectAoTex,
      blister.position.x,
      blister.position.z,
      blisterCfg.w * 0.92,
      blisterCfg.d * 0.9,
      blister.rotation.y,
      0.56
    );
    addShadowDisc(
      shadowsGroup,
      shadowTex,
      blister.position.x,
      blister.position.z,
      blisterCfg.w * 0.6,
      blisterCfg.d * 0.68,
      0.44
    );

    // Two foreground loose bevelled film-coated oval tablets resting firmly on floor
    [
      { x: blisterCfg.looseXOffsets[0], z: exploded ? 1.16 : 0.88, ry: 0.45 },
      { x: blisterCfg.looseXOffsets[1], z: exploded ? 1.04 : 0.74, ry: -0.3 },
    ].forEach((lt, i) => {
      const tab = createOvalTablet(i === 0 ? tabletWhiteMat : tabletAccentMat, 1.0, hasScoreLine);
      tab.position.set(lt.x, GROUND_Y, lt.z);
      tab.rotation.y = lt.ry;
      seatOnFloor(tab, GROUND_Y);
      group.add(tab);
      addShadowDisc(shadowsGroup, shadowTex, lt.x, lt.z, 0.19, 0.13, 0.56);
    });
  } else if (packType === 'sachet-box') {
    const cW = 2.28;
    const cH = 1.54;
    const cD = 0.72;
    const carton = createCartonMesh(cW, cH, cD, boxMat, sideMat, topMat, !isSoftwareGl);
    carton.position.set(exploded ? -0.18 : 0, GROUND_Y + cH * 0.5, exploded ? -0.78 : -0.46);
    carton.rotation.y = 0.14;
    group.add(carton);
    addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, cW, cD, carton.rotation.y, 0.72);
    addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 1.48, 0.72, 0.5);

    const lidTrimMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      roughness: 0.55,
      metalness: 0.08,
      envMapIntensity: 0.25,
    });
    const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.02, 0.1, cD + 0.02), lidTrimMat);
    lidTrim.position.set(carton.position.x, GROUND_Y + cH - 0.05, carton.position.z);
    lidTrim.rotation.y = carton.rotation.y;
    group.add(lidTrim);

    const sachetFaceMat = new THREE.MeshStandardMaterial({
      map: sachetTex || tex,
      roughness: 0.58,
      metalness: 0.18,
      envMapIntensity: 0.28,
    });
    const sachetBackMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.4,
      metalness: 0.64,
      envMapIntensity: 0.45,
      side: THREE.DoubleSide,
    });
    const crimpMat = new THREE.MeshStandardMaterial({
      color: accentColor.clone().lerp(new THREE.Color(0xe2e8f0), 0.4),
      roughness: 0.44,
      metalness: 0.58,
      envMapIntensity: 0.4,
      bumpMap: crimpBumpTex,
      bumpScale: 0.022,
    });
    const notchMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.65,
      metalness: 0.1,
    });

    const createSachetUnit = () => {
      const s = new THREE.Group();
      const baseW = 1.98;
      const baseD = 1.06;
      const flange = new THREE.Mesh(new THREE.BoxGeometry(baseW, 0.02, baseD), crimpMat);
      s.add(flange);

      const seamThick = 0.028;
      const sideSeamGeo = new THREE.BoxGeometry(0.11, seamThick, baseD);
      const leftSeam = new THREE.Mesh(sideSeamGeo, crimpMat);
      leftSeam.position.set(-baseW * 0.5 + 0.055, 0, 0);
      const rightSeam = new THREE.Mesh(sideSeamGeo, crimpMat);
      rightSeam.position.set(baseW * 0.5 - 0.055, 0, 0);

      const hSeamGeo = new THREE.BoxGeometry(baseW, seamThick, 0.095);
      const frontSeam = new THREE.Mesh(hSeamGeo, crimpMat);
      frontSeam.position.set(0, 0, baseD * 0.5 - 0.048);
      const backSeam = new THREE.Mesh(hSeamGeo, crimpMat);
      backSeam.position.set(0, 0, -baseD * 0.5 + 0.048);
      s.add(leftSeam, rightSeam, frontSeam, backSeam);

      const topPillow = new THREE.Mesh(createSachetPillowGeo(1.74, 0.86, 0.13), sachetFaceMat);
      topPillow.position.y = 0.011;
      const botPillow = new THREE.Mesh(createSachetPillowGeo(1.74, 0.86, 0.085), sachetBackMat);
      botPillow.scale.y = -1;
      botPillow.position.y = -0.011;
      s.add(topPillow, botPillow);

      const notch = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.032, 0.08), notchMat);
      notch.position.set(baseW * 0.5 - 0.055, 0.002, baseD * 0.5 - 0.042);
      s.add(notch);
      return s;
    };

    if (exploded) {
      [
        { x: -0.92, y: GROUND_Y + 0.25, z: 0.62, rx: 0.48, ry: 0.22, rz: 0.04 },
        { x: 0.08, y: GROUND_Y + 0.18, z: 0.9, rx: 0.34, ry: -0.04, rz: -0.02 },
        { x: 1.04, y: GROUND_Y + 0.26, z: 0.58, rx: 0.5, ry: -0.22, rz: -0.04 },
      ].forEach((cfg) => {
        const unit = createSachetUnit();
        unit.scale.setScalar(0.8);
        unit.position.set(cfg.x, cfg.y, cfg.z);
        unit.rotation.set(cfg.rx, cfg.ry, cfg.rz);
        seatOnFloor(unit, GROUND_Y);
        group.add(unit);
        addShadowDisc(shadowsGroup, shadowTex, cfg.x, cfg.z, 0.82, 0.48, 0.48);
      });
    } else {
      const heroSachet = createSachetUnit();
      heroSachet.scale.setScalar(0.92);
      heroSachet.position.set(0.32, GROUND_Y + 0.24, 0.56);
      heroSachet.rotation.set(0.46, -0.14, -0.01);
      seatOnFloor(heroSachet, GROUND_Y);
      group.add(heroSachet);
      addShadowDisc(shadowsGroup, shadowTex, 0.32, 0.56, 1.0, 0.58, 0.52);
    }
  } else if (packType === 'ampoule-box') {
    const cW = 2.66;
    const cH = 1.44;
    const cD = 0.66;
    const carton = createCartonMesh(cW, cH, cD, boxMat, sideMat, topMat, !isSoftwareGl);
    carton.position.set(0, GROUND_Y + cH * 0.5, exploded ? -0.78 : -0.48);
    carton.rotation.y = 0.08;
    group.add(carton);
    addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, cW, cD, carton.rotation.y, 0.72);
    addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 1.62, 0.7, 0.5);

    const trayGroup = new THREE.Group();
    const trayH = 0.14;
    const trayMesh = new THREE.Mesh(new THREE.BoxGeometry(2.58, trayH, 0.86), trayMat);
    trayMesh.position.y = trayH * 0.5;
    trayGroup.add(trayMesh);

    const ampGeo = createAmpouleGeo();
    const ampLiquidGeo = new THREE.CylinderGeometry(0.125, 0.125, 0.46, 20);
    const ampLabelGeo = new THREE.CylinderGeometry(0.148, 0.148, 0.42, 24, 1, true);
    const breakRingGeo = new THREE.TorusGeometry(0.056, 0.012, 12, 24);

    for (let i = 0; i < 10; i++) {
      const amp = new THREE.Group();
      const glass = new THREE.Mesh(ampGeo, clearGlassMat);
      glass.renderOrder = 3;
      const liq = new THREE.Mesh(ampLiquidGeo, liquidMat);
      liq.position.y = 0.27;
      const lbl = new THREE.Mesh(ampLabelGeo, vialLabelMat);
      lbl.position.y = 0.3;
      lbl.rotation.y = Math.PI;
      const ring = new THREE.Mesh(breakRingGeo, capMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.81;
      amp.add(glass, liq, lbl, ring);
      amp.scale.set(0.76, 0.88, 0.76);
      // Base of every ampoule sits strictly ON TOP of the tray (no piercing through!)
      amp.position.set((i - 4.5) * 0.238, trayH, 0);
      trayGroup.add(amp);
    }
    trayGroup.position.set(0, GROUND_Y, exploded ? 0.68 : 0.42);
    group.add(trayGroup);
    addRectContactAo(shadowsGroup, rectAoTex, trayGroup.position.x, trayGroup.position.z, 2.58, 0.86, 0, 0.62);
    addShadowDisc(shadowsGroup, shadowTex, trayGroup.position.x, trayGroup.position.z, 1.56, 0.62, 0.48);
  } else if (packType === 'gummies-jar') {
    const jarGroup = new THREE.Group();
    const jar = new THREE.Mesh(createJarGeo(), clearGlassMat);
    jar.renderOrder = 3;
    const wrap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.848, 0.848, 0.98, 40, 1, true),
      vialLabelMat
    );
    wrap.position.y = 0.74;
    wrap.rotation.y = Math.PI;
    wrap.renderOrder = 4;

    const gummyColors = [accentColor, new THREE.Color('#F59E0B'), new THREE.Color('#EF4444')];
    const gummyGeo = new THREE.SphereGeometry(0.16, 14, 14);
    for (let g = 0; g < 14; g++) {
      const gm = new THREE.Mesh(
        gummyGeo,
        new THREE.MeshPhysicalMaterial({
          color: gummyColors[g % 3],
          roughness: 0.36,
          clearcoat: 0.38,
          envMapIntensity: 0.32,
        })
      );
      const angle = g * 1.9;
      const rad = 0.25 + (g % 3) * 0.16;
      gm.position.set(Math.cos(angle) * rad, 0.22 + Math.floor(g / 4) * 0.22, Math.sin(angle) * rad);
      gm.scale.set(1.1, 0.8, 1.0);
      jarGroup.add(gm);
    }

    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.76, 0.3, 36), capMat);
    lid.position.y = exploded ? 2.15 : 1.78;
    const lidRing = new THREE.Mesh(new THREE.CylinderGeometry(0.77, 0.77, 0.06, 36), aluCrimpMat);
    lidRing.position.y = lid.position.y - 0.12;

    jarGroup.add(jar, wrap, lid, lidRing);
    jarGroup.position.set(0, GROUND_Y, 0);
    seatOnFloor(jarGroup, GROUND_Y);
    group.add(jarGroup);
    addShadowDisc(shadowsGroup, shadowTex, 0, 0, 1.06, 1.02, 0.56);
  } else if (packType === 'lvp-bottle') {
    const bottle = new THREE.Group();
    const body = new THREE.Mesh(createLvpBottleGeo(), clearGlassMat);
    body.renderOrder = 3;
    const fluid = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 1.25, 32), liquidMat);
    fluid.position.y = 0.72;
    const label = new THREE.Mesh(
      new THREE.CylinderGeometry(0.625, 0.59, 0.88, 36, 1, true),
      vialLabelMat
    );
    label.position.y = 0.92;
    label.rotation.y = Math.PI;
    label.renderOrder = 4;
    const portL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.26, 20), capMat);
    portL.position.set(-0.11, 1.98, 0);
    const portR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.26, 20), capMat);
    portR.position.set(0.11, 1.98, 0);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 24), trayMat);
    collar.position.y = 1.88;

    bottle.add(body, fluid, label, collar, portL, portR);
    bottle.position.set(exploded ? 0.82 : 0, GROUND_Y, 0.1);
    seatOnFloor(bottle, GROUND_Y);
    group.add(bottle);
    addShadowDisc(shadowsGroup, shadowTex, bottle.position.x, bottle.position.z, 0.8, 0.76, 0.58);

    if (exploded) {
      const carton = createCartonMesh(1.18, 2.02, 1.04, boxMat, sideMat, topMat, !isSoftwareGl);
      carton.position.set(-0.88, GROUND_Y + 1.01, -0.18);
      carton.rotation.y = 0.16;
      group.add(carton);
      addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, 1.18, 1.04, carton.rotation.y, 0.7);
      addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 0.94, 0.78, 0.5);
    }
  } else if (packType === 'ortho-tray') {
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0xa1aebf,
      roughness: 0.34,
      metalness: 0.72,
      envMapIntensity: 0.55,
    });
    const tray = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.22, 1.44), titaniumMat);
    tray.position.set(0, GROUND_Y + 0.11, exploded ? 0.56 : 0.22);
    tray.castShadow = !isSoftwareGl;
    tray.receiveShadow = true;

    const plate1 = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.22), capMat);
    plate1.position.set(-0.18, 0.14, -0.36);
    const plate2 = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.18), foilMat);
    plate2.position.set(-0.24, 0.14, 0.02);
    const nail = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.78, 20), titaniumMat);
    nail.rotation.z = Math.PI / 2;
    nail.position.set(0, 0.14, 0.38);
    tray.add(plate1, plate2, nail);
    group.add(tray);
    addRectContactAo(shadowsGroup, rectAoTex, tray.position.x, tray.position.z, 2.32, 1.44, 0, 0.7);
    addShadowDisc(shadowsGroup, shadowTex, tray.position.x, tray.position.z, 1.48, 0.96, 0.48);

    const lid = createCartonMesh(2.36, 0.34, 1.48, boxMat, sideMat, topMat, !isSoftwareGl);
    lid.position.set(0, exploded ? GROUND_Y + 0.85 : GROUND_Y + 0.39, exploded ? -0.42 : -0.14);
    lid.rotation.x = exploded ? -0.18 : 0;
    group.add(lid);
  } else {
    // FIXED ZERO-CLIPPING, ZERO-FLOATING LIQUID BOTTLE + CARTON
    const cW = 1.12;
    const cH = 2.12;
    const cD = 0.88;
    const gap = exploded ? 0.68 : 0.34;
    const bRad = 0.47;
    const cartonX = -((cW + gap + bRad * 2) * 0.5) + cW * 0.5;
    const bottleX = cartonX + cW * 0.5 + gap + bRad;

    const carton = createCartonMesh(cW, cH, cD, boxMat, sideMat, topMat, !isSoftwareGl);
    carton.position.set(cartonX, GROUND_Y + cH * 0.5, -0.14);
    carton.rotation.y = 0.16;
    group.add(carton);
    addRectContactAo(shadowsGroup, rectAoTex, carton.position.x, carton.position.z, cW, cD, carton.rotation.y, 0.72);
    addShadowDisc(shadowsGroup, shadowTex, carton.position.x, carton.position.z, 0.92, 0.72, 0.5);

    const bottle = new THREE.Group();
    const body = new THREE.Mesh(createSyrupBottleGeo(), amberGlassMat);
    const label = new THREE.Mesh(
      new THREE.CylinderGeometry(0.476, 0.476, 0.96, 36, 1, true),
      vialLabelMat
    );
    label.position.y = 0.68;
    label.rotation.y = Math.PI;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.28, 28), aluCrimpMat);
    cap.position.y = 1.84;
    const dosingCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.23, 0.26, 28, 1, true),
      clearGlassMat
    );
    dosingCup.position.y = exploded ? 2.18 : 1.94;
    bottle.add(body, label, cap, dosingCup);
    bottle.position.set(bottleX, GROUND_Y, 0.18);
    seatOnFloor(bottle, GROUND_Y);
    group.add(bottle);
    addShadowDisc(shadowsGroup, shadowTex, bottle.position.x, bottle.position.z, 0.64, 0.6, 0.56);
  }

  // Faint mirrored studio floor reflection underneath the semi-transparent floor veil (zero extra render target)
  if (!isSoftwareGl) {
    const refl = group.clone(true);
    refl.scale.y = -0.3;
    refl.position.y = GROUND_Y * 1.3;
    refl.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = false;
        obj.receiveShadow = false;
        obj.renderOrder = -3;
      }
    });
    shadowsGroup.add(refl);
  }

  return { wrapper, subject: group };
}

function disposeGroup(group: THREE.Group) {
  const disposedGeos = new Set<THREE.BufferGeometry>();
  const disposedMats = new Set<THREE.Material>();
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
      if (obj.geometry && !disposedGeos.has(obj.geometry)) {
        disposedGeos.add(obj.geometry);
        obj.geometry.dispose();
      }
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m && !disposedMats.has(m)) {
          disposedMats.add(m);
          m.dispose();
        }
      });
    }
  });
}

export const Pack3DViewer = forwardRef<Pack3DViewerHandle, Pack3DViewerProps>(function Pack3DViewer(
  {
    packType,
    brand,
    generic,
    pack,
    primary,
    accent,
    layout,
    lang,
    exploded = false,
    initialZ = 4.9,
    className = 'w-full h-[420px]',
    ariaLabel = 'Interactive 3D pharmaceutical packaging preview',
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [logoTick, setLogoTick] = useState(0);

  const stageRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    root: THREE.Group;
    subject: THREE.Group | null;
    shadowTex: THREE.CanvasTexture;
    rectAoTex: THREE.CanvasTexture;
    floorAlphaTex: THREE.CanvasTexture;
    crimpBumpTex: THREE.CanvasTexture;
    paperboardBumpTex: THREE.CanvasTexture;
    blisterSealBumpTex: THREE.CanvasTexture;
    currentTex: THREE.CanvasTexture | null;
    currentSideTex: THREE.CanvasTexture | null;
    currentVialTex: THREE.CanvasTexture | null;
    currentSachetTex: THREE.CanvasTexture | null;
    maxAniso: number;
    texScale: number;
    fitDist: number;
    fitTarget: THREE.Vector3;
    isSoftwareGl: boolean;
    needsRender: boolean;
    renderNow: () => void;
    fitCamera: () => void;
  } | null>(null);

  // Preload official Aspirin Healthcare logo once so it draws crisply on every 3D carton
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!alive) return;
      logoImgRef.current = img;
      setLogoTick((t) => t + 1);
    };
    img.src = BRAND_LOGO_URL;
    return () => {
      alive = false;
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      resetCamera: () => {
        const s = stageRef.current;
        if (!s) return;
        s.fitCamera();
        s.needsRender = true;
        s.renderNow();
      },
      zoomBy: (factor: number) => {
        const s = stageRef.current;
        if (!s) return;
        const offset = s.camera.position.clone().sub(s.controls.target);
        const nextLen = Math.max(
          s.controls.minDistance,
          Math.min(s.controls.maxDistance, offset.length() * factor)
        );
        offset.setLength(nextLen);
        s.camera.position.copy(s.controls.target).add(offset);
        s.controls.update();
        s.needsRender = true;
        s.renderNow();
      },
    }),
    [initialZ, packType]
  );

  // Initialize Three.js scene once per mount
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isSoftwareGl = false;
    try {
      isSoftwareGl = detectSoftwareGl();
    } catch {
      isSoftwareGl = true;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const w = Math.max(240, container.clientWidth || 600);
    const h = Math.max(200, container.clientHeight || 400);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.cursor = 'grab';
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 100);
    camera.position.set(1.8, 1.4, initialZ);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.rotateSpeed = 0.7;
    controls.zoomSpeed = 0.8;
    controls.minDistance = 2.4;
    controls.maxDistance = 8.4;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.46;
    roomEnv.dispose();
    pmrem.dispose();

    // Soft studio lighting rig: neutral env + hemisphere bounce + soft key/fill/rim
    const hemi = new THREE.HemisphereLight(0xffffff, 0xeef0f3, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.0, 6.8, 5.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 3.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.normalBias = 0.025;
      keyLight.shadow.radius = 4;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf8fafc, 0.78);
    fillLight.position.set(-5.2, 3.6, 4.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.55);
    rimLight.position.set(-2.8, 3.4, -5.2);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    const shadowTex = createStudioShadowTex();
    const rectAoTex = createRectAoTex();
    const floorAlphaTex = createStudioFloorAlphaTex();
    const crimpBumpTex = createSachetCrimpBumpTex();
    const paperboardBumpTex = createPaperboardBumpTex();
    const blisterSealBumpTex = createBlisterHeatSealBumpTex();

    const fitBox = new THREE.Box3();
    const fitSize = new THREE.Vector3();
    const fitCenter = new THREE.Vector3();

    const state = {
      renderer,
      scene,
      camera,
      controls,
      root,
      subject: null as THREE.Group | null,
      shadowTex,
      rectAoTex,
      floorAlphaTex,
      crimpBumpTex,
      paperboardBumpTex,
      blisterSealBumpTex,
      currentTex: null as THREE.CanvasTexture | null,
      currentSideTex: null as THREE.CanvasTexture | null,
      currentVialTex: null as THREE.CanvasTexture | null,
      currentSachetTex: null as THREE.CanvasTexture | null,
      maxAniso: renderer.capabilities.getMaxAnisotropy(),
      texScale: renderer.capabilities.maxTextureSize >= 4096 ? 2 : 1,
      fitDist: initialZ,
      fitTarget: new THREE.Vector3(0, -0.2, 0),
      isSoftwareGl,
      needsRender: true,
      renderNow: () => renderer.render(scene, camera),
      fitCamera: () => {
        if (!state.subject) return;
        state.subject.updateMatrixWorld(true);
        fitBox.setFromObject(state.subject);
        fitBox.getSize(fitSize);
        fitBox.getCenter(fitCenter);

        const vFov = THREE.MathUtils.degToRad(camera.fov);
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
        const fillFraction = 0.7;
        const distY = fitSize.y / (2 * Math.tan(vFov / 2) * fillFraction);
        const distX = Math.max(fitSize.x, fitSize.z * 0.9) / (2 * Math.tan(hFov / 2) * fillFraction);
        const dist = Math.max(2.6, Math.max(distX, distY) + fitSize.z * 0.45);

        state.fitDist = dist;
        state.fitTarget.copy(fitCenter);
        controls.target.copy(fitCenter);
        controls.minDistance = dist * 0.62;
        controls.maxDistance = dist * 1.65;

        // Three-quarter elevated angle (azimuth ~21 deg right, elevation ~19 deg up)
        const azimuth = 0.36;
        const elevation = 0.33;
        camera.position.set(
          fitCenter.x + dist * Math.sin(azimuth) * Math.cos(elevation),
          fitCenter.y + dist * Math.sin(elevation),
          fitCenter.z + dist * Math.cos(azimuth) * Math.cos(elevation)
        );
        controls.update();
      },
    };
    stageRef.current = state;

    const onControlChange = () => {
      state.needsRender = true;
    };
    const onControlStart = () => {
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onControlEnd = () => {
      renderer.domElement.style.cursor = 'grab';
    };
    controls.addEventListener('change', onControlChange);
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    const resizeObserver = new ResizeObserver(() => {
      const nw = Math.max(200, container.clientWidth || 600);
      const nh = Math.max(180, container.clientHeight || 400);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
      state.fitCamera();
      state.needsRender = true;
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      if (controls.enableDamping) {
        controls.update();
      }
      if (state.needsRender) {
        renderer.render(scene, camera);
        state.needsRender = false;
      }
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlChange);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();
      disposeGroup(root);
      if (state.currentTex) state.currentTex.dispose();
      if (state.currentSideTex) state.currentSideTex.dispose();
      if (state.currentVialTex) state.currentVialTex.dispose();
      if (state.currentSachetTex) state.currentSachetTex.dispose();
      blisterSealBumpTex.dispose();
      paperboardBumpTex.dispose();
      crimpBumpTex.dispose();
      floorAlphaTex.dispose();
      rectAoTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      stageRef.current = null;
    };
  }, [initialZ]);

  // Rebuild pack mesh & artwork textures when props or loaded logo update
  useEffect(() => {
    const s = stageRef.current;
    if (!s) return;

    while (s.root.children.length > 0) {
      const child = s.root.children[0];
      s.root.remove(child);
      if (child instanceof THREE.Group) disposeGroup(child);
    }
    if (s.currentTex) s.currentTex.dispose();
    if (s.currentSideTex) s.currentSideTex.dispose();
    if (s.currentVialTex) s.currentVialTex.dispose();
    if (s.currentSachetTex) s.currentSachetTex.dispose();

    const tex = createPackTexture(
      brand,
      generic,
      pack,
      primary,
      accent,
      layout,
      lang,
      packType,
      logoImgRef.current,
      s.maxAniso,
      s.texScale
    );
    const sideTex = createSidePanelTexture(
      brand,
      generic,
      pack,
      primary,
      accent,
      s.maxAniso,
      s.texScale
    );
    const vialTex =
      packType === 'vial-carton' ||
      packType === 'strip-4x4' ||
      packType === 'ampoule-box' ||
      packType === 'lvp-bottle' ||
      packType === 'gummies-jar' ||
      packType === 'liquid-bottle'
        ? createVialLabelTexture(brand, generic, pack, primary, accent, s.maxAniso, s.texScale)
        : null;
    const sachetTex =
      packType === 'sachet-box'
        ? createSachetTexture(brand, generic, pack, primary, accent, lang, s.maxAniso, s.texScale)
        : null;

    s.currentTex = tex;
    s.currentSideTex = sideTex;
    s.currentVialTex = vialTex;
    s.currentSachetTex = sachetTex;

    const { wrapper, subject } = build3DProductMesh(
      packType,
      pack,
      generic,
      tex,
      sideTex,
      vialTex,
      sachetTex,
      s.crimpBumpTex,
      s.paperboardBumpTex,
      s.blisterSealBumpTex,
      s.shadowTex,
      s.rectAoTex,
      s.floorAlphaTex,
      primary,
      accent,
      exploded,
      s.isSoftwareGl
    );
    s.subject = subject;
    s.root.add(wrapper);
    s.fitCamera();
    s.needsRender = true;
    s.renderNow();
  }, [packType, brand, generic, pack, primary, accent, layout, lang, exploded, logoTick]);

  if (webglFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-b from-[#e9edf2] to-white p-6 text-center ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <div className="w-44 h-56 rounded-md shadow-xl border border-slate-200 flex flex-col justify-between p-4 bg-white text-slate-900">
          <div className="h-3 rounded-sm" style={{ backgroundColor: primary }} />
          <div className="text-left">
            <div className="text-[10px] font-mono text-slate-500">WHO-GMP · {lang}</div>
            <div className="font-headline font-bold text-xs leading-tight mt-1 text-[#0B2545]">
              {generic}
            </div>
            <div className="font-headline font-bold text-xs leading-tight uppercase text-[#0D9488] mt-1">
              {brand}
            </div>
          </div>
          <div
            className="text-[10px] font-mono text-white px-2 py-1 rounded-sm"
            style={{ backgroundColor: primary }}
          >
            {pack}
          </div>
        </div>
        <span className="mt-4 text-xs font-mono text-slate-600">
          2D Pack Preview (WebGL unavailable)
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative select-none touch-none rounded-xl bg-[linear-gradient(180deg,#e9edf2_0%,#f4f6f8_54%,#ffffff_100%)] ${className}`}
      role="img"
      aria-label={ariaLabel}
    />
  );
});
