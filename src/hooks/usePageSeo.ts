import { useEffect } from 'react';
import { RouteId } from '../types';

interface SeoMeta {
  title: string;
  description: string;
}

const ROUTE_SEO: Record<RouteId, SeoMeta> = {
  home: {
    title: 'Artemether Lumefantrine 20/120 & 80/480 | Aspirin Healthcare',
    description:
      'Buy WHO-GMP Artemether 20mg + Lumefantrine 120mg & 80mg + 480mg tablets direct from Aspirin Healthcare. Best price, best quality & prompt global delivery.',
  },
  catalog: {
    title: 'Artemether Lumefantrine & Export Catalog | Aspirin Healthcare',
    description:
      'Browse Artemether 20mg + Lumefantrine 120mg, 80mg + 480mg, and 570+ WHO-GMP finished formulations with best FOB/CIF pricing, CTD dossiers & prompt delivery.',
  },
  explorer: {
    title: '3D Packaging Studio — AL 20/120 & 80/480 | Aspirin Healthcare',
    description:
      'Customize private-label cartons and blisters in 3D for Artemether 20mg + Lumefantrine 120mg, 80mg + 480mg, injectables, and oral solids with fast dispatch.',
  },
  quality: {
    title: 'WHO-GMP Quality & Zone IVb Compliance | Aspirin Healthcare',
    description:
      'EU-GMP, WHO-GMP & PIC/S aligned quality, HPLC QC labs, Zone IVb stability, and CTD M1–M5 dossiers backing Artemether + Lumefantrine tablets worldwide.',
  },
  dashboard: {
    title: 'Client Portal & Saved Private Label Designs | Aspirin Healthcare',
    description:
      'Manage saved custom 3D artwork, track CTD dossiers, and reorder Artemether + Lumefantrine and commercial export batches directly with Aspirin Healthcare.',
  },
  contact: {
    title: 'Request Best Price Quote | Artemether Lumefantrine Export Desk',
    description:
      'Contact Aspirin Healthcare for best price FOB/CIF quotes, quality dossiers, and prompt delivery of Artemether 20/120mg & 80/480mg tablets across 38+ countries.',
  },
};

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageSeo(activeRoute: RouteId) {
  useEffect(() => {
    const seo = ROUTE_SEO[activeRoute] || ROUTE_SEO.home;
    document.title = seo.title;

    setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
  }, [activeRoute]);
}
