import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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

function createPackTexture(
  brand: string,
  generic: string,
  pack: string,
  primary: string,
  accent: string,
  layout: LabelLayout,
  lang: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F9FAFC';
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = 'rgba(17, 59, 122, 0.04)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 1024; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  if (layout === 'clinical-band') {
    ctx.fillStyle = primary;
    ctx.fillRect(0, 0, 1024, 210);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 210, 1024, 26);
    ctx.fillStyle = primary;
    ctx.fillRect(0, 960, 1024, 64);
  } else if (layout === 'diagonal-split') {
    ctx.fillStyle = primary;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(1024, 0);
    ctx.lineTo(1024, 310);
    ctx.lineTo(0, 185);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(0, 845);
    ctx.lineTo(1024, 715);
    ctx.lineTo(1024, 1024);
    ctx.lineTo(0, 1024);
    ctx.closePath();
    ctx.fill();
  } else if (layout === 'sterile-stripe') {
    ctx.fillStyle = primary;
    for (let x = 0; x < 1024; x += 56) {
      ctx.fillRect(x, 0, 28, 68);
      ctx.fillRect(x, 956, 28, 68);
    }
    ctx.fillStyle = accent;
    ctx.fillRect(0, 68, 1024, 16);
  } else {
    ctx.fillStyle = primary;
    ctx.fillRect(0, 0, 1024, 170);
    ctx.fillStyle = accent;
    ctx.fillRect(710, 0, 314, 1024);
  }

  ctx.fillStyle = layout === 'sterile-stripe' ? primary : '#FFFFFF';
  ctx.font = 'bold 38px Inter, sans-serif';
  ctx.fillText('ASPIRIN HEALTHCARE', 56, layout === 'sterile-stripe' ? 164 : 104);

  ctx.fillStyle = layout === 'sterile-stripe' ? accent : '#FFFFFF';
  ctx.font = 'bold 32px monospace';
  ctx.fillText((lang || 'EXPORT').slice(0, 12), 770, layout === 'sterile-stripe' ? 164 : 104);

  ctx.strokeStyle = layout === 'sterile-stripe' ? primary : '#113B7A';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 280, 150, 44);
  ctx.fillStyle = layout === 'sterile-stripe' ? primary : '#113B7A';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('WHO-GMP', 76, 310);

  const maxWidth = layout === 'bilingual-tender' ? 610 : 912;

  const drawWrappedLines = (
    text: string,
    x: number,
    startY: number,
    lineHeight: number,
    maxLines: number,
    fontSpec: string
  ) => {
    ctx.font = fontSpec;
    const words = String(text || '').split(/\s+/).filter(Boolean);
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
    lines.slice(0, maxLines).forEach((ln, idx) => {
      ctx.fillText(ln, x, startY + idx * lineHeight, maxWidth);
    });
    return lines.length;
  };

  ctx.fillStyle = layout === 'sterile-stripe' ? primary : '#0B1C30';
  const brandStr = brand || 'PRODUCT';
  ctx.font = 'bold 72px Sora, sans-serif';
  let brandLines = 1;
  if (ctx.measureText(brandStr).width <= maxWidth) {
    ctx.fillText(brandStr, 56, 440);
  } else {
    ctx.font = 'bold 56px Sora, sans-serif';
    if (ctx.measureText(brandStr).width <= maxWidth) {
      ctx.fillText(brandStr, 56, 435);
    } else {
      brandLines = drawWrappedLines(brandStr, 56, 405, 58, 2, 'bold 52px Sora, sans-serif');
    }
  }

  ctx.fillStyle = '#334155';
  const genericStr = generic || 'Pharmaceutical Formulation';
  const genericY = brandLines > 1 ? 515 : 505;
  drawWrappedLines(genericStr, 56, genericY, 42, 3, '600 32px Inter, sans-serif');

  const packStr = pack || '10 x 10';
  let packFontSize = 34;
  ctx.font = `bold ${packFontSize}px Inter, sans-serif`;
  while (packFontSize > 24 && ctx.measureText(packStr).width > maxWidth - 52) {
    packFontSize -= 2;
    ctx.font = `bold ${packFontSize}px Inter, sans-serif`;
  }
  const pillW = Math.min(maxWidth, Math.max(440, ctx.measureText(packStr).width + 56));
  ctx.fillStyle = primary;
  ctx.fillRect(56, 650, pillW, 78);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(packStr, 82, 700, pillW - 52);

  ctx.fillStyle = '#0F172A';
  for (let bx = 56; bx < 340; bx += 14) {
    const bw = bx % 28 === 0 ? 8 : 4;
    ctx.fillRect(bx, 795, bw, 76);
  }
  ctx.fillStyle = '#475569';
  ctx.font = '600 22px monospace';
  ctx.fillText('LOT: AH-2609 · EXP: 2029', 56, 910);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, Math.min(8, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

function createStudioShadowTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(128, 128, 12, 128, 128, 120);
  grad.addColorStop(0, 'rgba(3, 17, 41, 0.55)');
  grad.addColorStop(0.55, 'rgba(3, 17, 41, 0.22)');
  grad.addColorStop(1, 'rgba(3, 17, 41, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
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

function createVialGeo(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.36, 0.0),
    new THREE.Vector2(0.42, 0.06),
    new THREE.Vector2(0.42, 0.96),
    new THREE.Vector2(0.38, 1.08),
    new THREE.Vector2(0.22, 1.18),
    new THREE.Vector2(0.22, 1.32),
    new THREE.Vector2(0.27, 1.36),
    new THREE.Vector2(0.27, 1.42),
    new THREE.Vector2(0.18, 1.42),
  ];
  return new THREE.LatheGeometry(pts, 36);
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

function createCartonMesh(
  w: number,
  h: number,
  d: number,
  boxMat: THREE.Material,
  sideMat: THREE.Material
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, [sideMat, sideMat, sideMat, sideMat, boxMat, boxMat]);
  const edges = new THREE.EdgesGeometry(geo);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 })
  );
  mesh.add(line);
  return mesh;
}

function build3DProductMesh(
  packType: PackType,
  tex: THREE.CanvasTexture,
  shadowTex: THREE.CanvasTexture,
  primaryHex: string,
  accentHex: string,
  exploded: boolean
): THREE.Group {
  const group = new THREE.Group();
  const primaryColor = new THREE.Color(primaryHex || '#113B7A');
  const accentColor = new THREE.Color(accentHex || '#00A83E');

  const boxMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.04 });
  const sideMat = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.42, metalness: 0.06 });
  const clearGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.06,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 0.95,
    transparent: true,
    opacity: 0.56,
  });
  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x78350f,
    roughness: 0.08,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.84,
  });
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    roughness: 0.05,
    metalness: 0.0,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.72,
  });
  const lyoCakeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85, metalness: 0.0 });
  const capMat = new THREE.MeshPhysicalMaterial({ color: accentColor, roughness: 0.24, metalness: 0.12, clearcoat: 0.6 });
  const aluCrimpMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.92 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, metalness: 0.02 });
  const foilMat = new THREE.MeshStandardMaterial({ color: 0xdce4ee, roughness: 0.22, metalness: 0.85 });
  const pvcDomeMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.42,
  });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45, metalness: 0.05 });

  const offset = exploded ? 1.15 : 0.45;

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.95, 48),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -1.28;
  group.add(shadowDisc);

  if (packType === 'carton-blister') {
    const carton = createCartonMesh(2.3, 1.42, 0.68, boxMat, sideMat);
    carton.position.set(0, 0.32, -offset * 0.42);
    group.add(carton);

    const blisterGroup = new THREE.Group();
    const foilBase = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.04, 0.92), foilMat);
    blisterGroup.add(foilBase);

    const tabletMat1 = new THREE.MeshPhysicalMaterial({ color: accentColor, roughness: 0.25, clearcoat: 0.5 });
    const tabletMat2 = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.25, clearcoat: 0.5 });
    const pillGeo = new THREE.SphereGeometry(0.115, 20, 16);
    const domeGeo = new THREE.SphereGeometry(0.14, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2);

    for (let r = -0.22; r <= 0.22; r += 0.44) {
      for (let c = -0.76; c <= 0.76; c += 0.38) {
        const pill = new THREE.Mesh(pillGeo, Math.round(c * 10) % 2 === 0 ? tabletMat1 : tabletMat2);
        pill.scale.set(1.0, 0.46, 1.0);
        pill.position.set(c, 0.065, r);
        blisterGroup.add(pill);

        const dome = new THREE.Mesh(domeGeo, pvcDomeMat);
        dome.scale.set(1.0, 0.72, 1.0);
        dome.position.set(c, 0.02, r);
        blisterGroup.add(dome);
      }
    }
    blisterGroup.position.set(0, -0.72, offset);
    blisterGroup.rotation.x = -0.22;
    group.add(blisterGroup);
  } else if (packType === 'ampoule-box') {
    const carton = createCartonMesh(2.74, 1.36, 0.68, boxMat, sideMat);
    carton.position.set(0, 0.44, -offset * 0.48);
    group.add(carton);

    const trayGroup = new THREE.Group();
    trayGroup.add(new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.12, 0.92), trayMat));

    const ampGeo = createAmpouleGeo();
    const ampLiquidGeo = new THREE.CylinderGeometry(0.125, 0.125, 0.46, 20);
    const ampLabelGeo = new THREE.CylinderGeometry(0.148, 0.148, 0.42, 24, 1, true);
    const breakRingGeo = new THREE.TorusGeometry(0.056, 0.012, 12, 24);

    for (let i = 0; i < 10; i++) {
      const amp = new THREE.Group();
      const glass = new THREE.Mesh(ampGeo, clearGlassMat);
      const liq = new THREE.Mesh(ampLiquidGeo, liquidMat);
      liq.position.y = 0.27;
      const lbl = new THREE.Mesh(ampLabelGeo, boxMat);
      lbl.position.y = 0.3;
      const ring = new THREE.Mesh(breakRingGeo, capMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.81;
      amp.add(glass, liq, lbl, ring);
      amp.scale.set(0.76, 0.92, 0.76);
      amp.position.set((i - 4.5) * 0.245, -0.42, 0);
      amp.rotation.x = -0.28;
      trayGroup.add(amp);
    }
    trayGroup.position.set(0, -0.35, offset);
    group.add(trayGroup);
  } else if (packType === 'vial-carton') {
    const carton = createCartonMesh(1.18, 2.02, 1.18, boxMat, sideMat);
    carton.position.set(-offset * 0.72, -0.05, -0.1);
    group.add(carton);

    const vial = new THREE.Group();
    const glass = new THREE.Mesh(createVialGeo(), clearGlassMat);
    const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.42, 28), lyoCakeMat);
    cake.position.y = 0.24;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.425, 0.425, 0.74, 32, 1, true), boxMat);
    label.position.y = 0.52;
    const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.14, 24), rubberMat);
    stopper.position.y = 1.42;
    const crimp = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 28), aluCrimpMat);
    crimp.position.y = 1.44;
    const flipCap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.09, 28), capMat);
    flipCap.position.y = exploded ? 1.72 : 1.56;

    vial.add(glass, cake, label, stopper, crimp, flipCap);
    vial.position.set(offset * 0.82, -0.82, 0.35);
    group.add(vial);
  } else if (packType === 'gummies-jar') {
    const jarGroup = new THREE.Group();
    const jar = new THREE.Mesh(createJarGeo(), clearGlassMat);
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.848, 0.848, 0.98, 36, 1, true), boxMat);
    wrap.position.y = 0.74;

    const gummyColors = [accentColor, new THREE.Color('#F59E0B'), new THREE.Color('#EF4444')];
    const gummyGeo = new THREE.SphereGeometry(0.16, 14, 14);
    for (let g = 0; g < 14; g++) {
      const gm = new THREE.Mesh(
        gummyGeo,
        new THREE.MeshPhysicalMaterial({ color: gummyColors[g % 3], roughness: 0.28, clearcoat: 0.7 })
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
    jarGroup.position.set(0, -0.95, 0);
    group.add(jarGroup);
  } else if (packType === 'lvp-bottle') {
    const bottle = new THREE.Group();
    const body = new THREE.Mesh(createLvpBottleGeo(), clearGlassMat);
    const fluid = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 1.25, 32), liquidMat);
    fluid.position.y = 0.72;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.625, 0.59, 0.88, 36, 1, true), boxMat);
    label.position.y = 0.92;
    const portL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.26, 20), capMat);
    portL.position.set(-0.11, 1.98, 0);
    const portR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.26, 20), capMat);
    portR.position.set(0.11, 1.98, 0);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 24), trayMat);
    collar.position.y = 1.88;

    bottle.add(body, fluid, label, collar, portL, portR);
    bottle.position.set(exploded ? 0.65 : 0, -0.98, 0);
    group.add(bottle);

    if (exploded) {
      const carton = createCartonMesh(1.22, 2.02, 1.22, boxMat, sideMat);
      carton.position.set(-0.98, -0.05, -0.2);
      group.add(carton);
    }
  } else if (packType === 'ortho-tray') {
    const titaniumMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.9 });
    const tray = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.22, 1.48), titaniumMat);
    tray.position.set(0, -0.45, offset * 0.45);
    tray.rotation.x = 0.2;

    const plate1 = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.22), capMat);
    plate1.position.set(-0.18, 0.14, -0.36);
    const plate2 = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.18), foilMat);
    plate2.position.set(-0.24, 0.14, 0.02);
    const nail = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.78, 20), titaniumMat);
    nail.rotation.z = Math.PI / 2;
    nail.position.set(0, 0.14, 0.38);
    tray.add(plate1, plate2, nail);

    const lid = createCartonMesh(2.38, 0.44, 1.52, boxMat, sideMat);
    lid.position.set(0, exploded ? 0.65 : 0.15, -offset * 0.35);
    lid.rotation.x = 0.2;
    group.add(tray, lid);
  } else {
    const carton = createCartonMesh(1.12, 2.18, 0.88, boxMat, sideMat);
    carton.position.set(-offset * 0.72, -0.02, -0.08);

    const bottle = new THREE.Group();
    const body = new THREE.Mesh(createSyrupBottleGeo(), amberGlassMat);
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.476, 0.476, 0.96, 36, 1, true), boxMat);
    label.position.y = 0.68;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.28, 28), aluCrimpMat);
    cap.position.y = 1.84;
    const dosingCup = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.23, 0.26, 28, 1, true), clearGlassMat);
    dosingCup.position.y = exploded ? 2.18 : 1.92;
    bottle.add(body, label, cap, dosingCup);
    bottle.position.set(offset * 0.85, -0.92, 0.35);
    group.add(carton, bottle);
  }

  return group;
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
    initialZ = 4.6,
    className = 'w-full h-[420px]',
    ariaLabel = 'Interactive 3D pharmaceutical packaging preview',
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stageRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    root: THREE.Group;
    shadowTex: THREE.CanvasTexture;
    currentTex: THREE.CanvasTexture | null;
    maxAniso: number;
    rotX: number;
    rotY: number;
    targetRotX: number;
    targetRotY: number;
    isSoftwareGl: boolean;
    needsRender: boolean;
    renderNow: () => void;
  } | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      resetCamera: () => {
        const s = stageRef.current;
        if (!s) return;
        s.targetRotY = 0.35;
        s.targetRotX = 0.14;
        s.camera.position.z = initialZ;
        s.needsRender = true;
        s.renderNow();
      },
      zoomBy: (factor: number) => {
        const s = stageRef.current;
        if (!s) return;
        s.camera.position.z = Math.max(2.6, Math.min(7.8, s.camera.position.z * factor));
        s.needsRender = true;
        s.renderNow();
      },
    }),
    [initialZ]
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 0.36, initialZ);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.6);
    fillLight.position.set(-5, 2, 4);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0x00a83e, 0.55);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const root = new THREE.Group();
    root.rotation.set(0.14, 0.35, 0);
    scene.add(root);

    const shadowTex = createStudioShadowTex();

    const state = {
      renderer,
      scene,
      camera,
      root,
      shadowTex,
      currentTex: null as THREE.CanvasTexture | null,
      maxAniso: renderer.capabilities.getMaxAnisotropy(),
      rotX: 0.14,
      rotY: 0.35,
      targetRotX: 0.14,
      targetRotY: 0.35,
      isSoftwareGl,
      needsRender: true,
      renderNow: () => renderer.render(scene, camera),
    };
    stageRef.current = state;

    let dragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      state.targetRotY += (e.clientX - prevX) * 0.01;
      state.targetRotX = Math.max(-0.8, Math.min(0.8, state.targetRotX + (e.clientY - prevY) * 0.01));
      prevX = e.clientX;
      prevY = e.clientY;
      state.needsRender = true;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.07 : 0.93;
      camera.position.z = Math.max(2.6, Math.min(7.8, camera.position.z * factor));
      state.needsRender = true;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      const nw = Math.max(200, container.clientWidth || 600);
      const nh = Math.max(180, container.clientHeight || 400);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
      state.needsRender = true;
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);

      if (!state.isSoftwareGl && !dragging) {
        state.targetRotY += 0.0035;
        state.needsRender = true;
      }

      const dY = state.targetRotY - state.rotY;
      const dX = state.targetRotX - state.rotX;
      if (Math.abs(dY) > 0.0005 || Math.abs(dX) > 0.0005) {
        state.rotY += dY * (state.isSoftwareGl ? 0.35 : 0.12);
        state.rotX += dX * (state.isSoftwareGl ? 0.35 : 0.12);
        root.rotation.y = state.rotY;
        root.rotation.x = state.rotX;
        state.needsRender = true;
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
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('wheel', onWheel);
      disposeGroup(root);
      if (state.currentTex) state.currentTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      stageRef.current = null;
    };
  }, [initialZ]);

  // Rebuild pack mesh & artwork texture when props update
  useEffect(() => {
    const s = stageRef.current;
    if (!s) return;

    while (s.root.children.length > 0) {
      const child = s.root.children[0];
      s.root.remove(child);
      if (child instanceof THREE.Group) disposeGroup(child);
    }
    if (s.currentTex) {
      s.currentTex.dispose();
      s.currentTex = null;
    }

    const tex = createPackTexture(brand, generic, pack, primary, accent, layout, lang, s.maxAniso);
    s.currentTex = tex;
    const meshGroup = build3DProductMesh(packType, tex, s.shadowTex, primary, accent, exploded);
    s.root.add(meshGroup);
    s.needsRender = true;
    s.renderNow();
  }, [packType, brand, generic, pack, primary, accent, layout, lang, exploded]);

  if (webglFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-md border border-dark-outline-variant bg-navy-elevated/80 p-6 text-center ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <div
          className="w-40 h-48 rounded-md shadow-2xl border border-white/20 flex flex-col justify-between p-4 bg-white text-slate-900"
        >
          <div className="h-3 rounded-sm" style={{ backgroundColor: primary }} />
          <div className="text-left">
            <div className="text-[10px] font-mono text-slate-500">WHO-GMP · {lang}</div>
            <div className="font-headline font-bold text-sm leading-tight mt-1">{brand}</div>
            <div className="text-[11px] text-slate-600 mt-1 line-clamp-2">{generic}</div>
          </div>
          <div className="text-[10px] font-mono text-white px-2 py-1 rounded-sm" style={{ backgroundColor: primary }}>
            {pack}
          </div>
        </div>
        <span className="mt-4 text-xs font-mono text-dark-on-surface-variant">
          2D Pack Preview (WebGL unavailable)
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative select-none touch-none ${className}`}
      role="img"
      aria-label={ariaLabel}
    />
  );
});
