/**
 * Configuración central del sitio Grascan Build.
 * Estructura y textos según el documento "Website GRASCAN BUILD".
 * Los datos de contacto (email, teléfono, dirección) siguen PENDIENTES de que el cliente los envíe
 * ("waiting for info" en el documento). Cuando lleguen, rellenar `email` / `phone` / `office`.
 */

export const site = {
  name: 'Grascan Build',
  legalName: 'Grascan Build',
  /**
   * Tagline (cliente: le gusta "Built on experience" y pidió reforzar "ready for what's next" hacia
   * "focused on the future"). Se usa en el hero, el footer y los metadatos: cambiarla aquí la cambia en todo el sitio.
   */
  tagline: 'Built on experience. Focused on the future.',
  /** Email de estimating: recibe las solicitudes de Become a Supplier / Trade Partner (CCDC 11). PENDIENTE del cliente. */
  estimatingEmail: '',
  description:
    'Backed by the experience of Grascan Construction, Grascan Build delivers commercial, industrial and institutional buildings with the same commitment to safety, quality and performance that has defined Grascan since 1987.',
  founded: 1987,
  /** TODO: pendiente del cliente ("waiting for info"). Vacío = no se muestra. */
  email: '',
  /** TODO: pendiente del cliente ("waiting for info"). Vacío = no se muestra. */
  phone: '',
  social: [] as { label: string; href: string }[],
  /**
   * Endpoint de formularios. GitHub Pages no procesa formularios: poner aquí la URL
   * de Formspree / Basin / API propia. Vacío = Netlify Forms (si se aloja en Netlify).
   */
  formEndpoint: '',
};

import { services, markets } from './data/services';
import { healthSafety } from './data/sections';

export interface MenuChild { label: string; href: string; /** Sub-apartado (se muestra sangrado bajo el anterior). */ sub?: boolean }
export interface MenuItem { label: string; href: string; children?: MenuChild[] }

/**
 * Menú principal (navbar con submenús y menú hamburguesa).
 * Orden según las correcciones del cliente (dic. 2026): About · Delivery Models (Percon) · Sectors (Matheson) ·
 * Projects · Safety (lo más importante de la compañía) · Subcontractors (Matheson / Kenaidan / Buttcon) · Careers · Contact.
 * El logo lleva a la Home, por eso "Home" ya no aparece como apartado (más limpio, como Aquicon y Kenaidan).
 */
export const menu: MenuItem[] = [
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About Grascan Build', href: '/about#about' },
      { label: 'Our Approach', href: '/about#approach' },
      { label: 'Why Grascan Build', href: '/why-grascan-build' },
      { label: 'Our Commitment', href: '/commitment' },
      { label: 'Our People', href: '/about#people' },
      { label: 'News & Insights', href: '/news' },
    ],
  },
  {
    label: 'Delivery Models',
    href: '/delivery-models',
    children: services.flatMap((s) => [
      { label: s.title, href: `/delivery-models#${s.slug}` },
      ...(s.approaches ?? []).map((a) => ({ label: a.title, href: `/delivery-models#${a.slug}`, sub: true })),
    ]),
  },
  {
    label: 'Sectors',
    href: '/sectors',
    children: markets.map((m) => ({ label: m.title, href: `/sectors#${m.slug}` })),
  },
  {
    label: 'Projects',
    href: '/projects',
    children: [
      { label: 'All Projects', href: '/projects' },
      ...services.filter((s) => s.model).map((s) => ({ label: `${s.title} projects`, href: `/projects?model=${s.slug}`, sub: true })),
    ],
  },
  {
    label: 'Safety',
    href: '/health-safety',
    children: [
      { label: 'Safety First', href: '/health-safety#overview' },
      ...healthSafety.sections.map((h) => ({
        label: h.id === 'cor' ? 'Certificate of Recognition (COR) / ISO 45001' : h.title,
        href: `/health-safety#${h.id}`,
      })),
      { label: 'Report a Near Miss', href: '/health-safety#report' },
    ],
  },
  {
    label: 'Subcontractors',
    href: '/subcontractors',
    children: [
      { label: 'Partner with Grascan Build', href: '/subcontractors' },
      { label: 'Tender Opportunities', href: '/subcontractors/tender-opportunities' },
      { label: 'Become a Supplier / Trade Partner (CCDC 11)', href: '/subcontractors/become-a-partner' },
      { label: 'Diversity, Equity & Inclusion', href: '/subcontractors#dei' },
      { label: 'Buy Ontario', href: '/subcontractors#buy-ontario' },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
    children: [
      { label: 'Why Grascan Build', href: '/careers#why' },
      { label: 'Career Opportunities', href: '/careers#opportunities' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact',
    children: [{ label: 'Contact Us', href: '/contact' }],
  },
];

export const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
];

/** Statement bajo el hero. */
export const highlights = [
  { label: 'Established 1987', value: 'Grascan experience' },
  { label: 'Ontario', value: 'Building & construction' },
  { label: 'Safety', value: 'Quality & accountability' },
  { label: 'Complex projects', value: 'Delivered with precision' },
] as const;

/** Oficinas: el documento sólo confirma la región. Dirección, teléfono y email pendientes. */
export const office = {
  region: 'Ontario',
  city: 'Toronto, Ontario, Canada',
  note: 'Serving clients and projects across Ontario.',
};

/** Sectores de proyecto (campo `sector` de cada proyecto). Deben coincidir con los títulos de `markets` (src/data/services.ts). */
export const sectors = ['Transit & Stations', 'Institutional', 'Commercial', 'Industrial', 'Multi-Unit Residential'] as const;

export type Sector = (typeof sectors)[number];

/**
 * Modelos de entrega (slugs de src/data/services.ts con `model: true`). En cada proyecto (.md) se indican en
 * `models: [design-build]` y así aparece en "Related projects" de la página Delivery Models (/projects?model=…).
 */
export const deliveryModels = ['general-contracting', 'construction-management', 'design-build', 'alternative-project-delivery'] as const;
