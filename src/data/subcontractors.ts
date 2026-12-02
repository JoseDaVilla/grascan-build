/**
 * Textos de Subcontractors (Partner with Grascan Build · Tender Opportunities · Become a Supplier / Trade Partner)
 * y de Our Commitment. Correcciones del cliente (dic. 2026), referencias:
 *  - Matheson "Subcontractor Partners" (doing business with…, bidding opportunities, safety band, talk to us) y "Our Commitment".
 *  - Kenaidan "Partner with Kenaidan" (3 pasos) y "Bidding Opportunities".
 *  - Buttcon "Become a Supplier Trade Partner" (formulario con CCDC 11 que llega a estimating).
 *  - Notas del cliente: DEI for tenders, Buy Ontario, experiencia en estaciones / civil relacionada.
 */

export const partner = {
  eyebrow: 'Subcontractors & Suppliers',
  title: 'Partner with Grascan Build',
  lead: 'We build long-term relationships with skilled, safety-focused trade partners and suppliers. Everything you need to prequalify, find current tenders and work with us is here.',
  intro: [
    'Grascan Build relies on a network of subcontractors, suppliers and service providers who share our commitment to safety, quality and accountability. We value trusted, long-term relationships and the local businesses and workers in the communities where we build.',
    'As a growing building division supported by Grascan’s established civil construction organization, we are expanding our trade network across the Greater Toronto Area and Ontario, with a particular focus on transit stations and related civil work.',
  ],
  steps: [
    { n: '01', title: 'Prequalify', text: 'Submit your CCDC 11 Contractor’s Qualification Statement so we understand your capabilities, experience, safety record and bonding capacity.' },
    { n: '02', title: 'Get invited to bid', text: 'Prequalified trade partners are invited to bid on packages in their trade as tender opportunities arise.' },
    { n: '03', title: 'Build together', text: 'Join our project teams and deliver quality work safely, on schedule and on budget.' },
  ],
  safety: {
    title: 'Safety above all else.',
    text: 'Every trade partner on a Grascan Build site works to the same standard. Subcontractors are expected to meet applicable legal requirements, maintain WSIB coverage, follow site-specific safety plans and take part in orientations, toolbox talks and inspections.',
    items: ['WSIB clearance and insurance certificates kept current', 'Site-specific safety orientation before starting work', 'Hazard assessments and safe work procedures for your scope', 'Incident, near-miss and hazard reporting'],
  },
  contacts: [
    { label: 'Prequalification & CCDC 11', text: 'Become a Supplier / Trade Partner form', href: '/subcontractors/become-a-partner' },
    { label: 'Tenders & bid questions', text: 'Estimating team', href: 'estimating' },
    { label: 'Invoices & insurance certificates', text: 'Contact our team', href: '/contact?topic=subcontractors#form' },
  ],
};

/** Diversity, Equity & Inclusion: para tenders y para Our Commitment. */
export const dei = {
  title: 'Diversity, Equity & Inclusion',
  subtitle: 'Equitable opportunities for the people and businesses who build with us.',
  paragraphs: [
    'Grascan Build is committed to a workplace and a supply chain that reflect the communities where we build. We respect the diversity of our employees, trade partners and collaborators, and we believe diverse teams make stronger projects.',
    'For tenders, we welcome bids from diverse-owned businesses, including Indigenous, women-owned, Black-owned and racialized-owned businesses, and businesses owned by persons with disabilities, veterans and 2SLGBTQI+ people. Trade partners can self-identify when they prequalify, which helps us meet the diversity, social procurement and community benefits requirements of our clients.',
  ],
  commitments: [
    { title: 'Equitable opportunities', text: 'Fair, transparent prequalification and bidding, with the same information and the same timelines for every trade partner.' },
    { title: 'An inclusive workplace', text: 'Sites and offices where everyone is treated with respect and can raise concerns without fear.' },
    { title: 'Respect for diversity', text: 'Valuing the backgrounds, experience and perspectives of employees, subcontractors and suppliers.' },
    { title: 'Inclusive hiring practices', text: 'Recruitment that reaches a wide range of candidates, including apprentices and people new to the trades.' },
  ],
};

/** Buy Ontario: preferencia por empresas, proveedores y trabajadores de Ontario. */
export const buyOntario = {
  title: 'Buy Ontario',
  subtitle: 'Ontario businesses, Ontario workers, Ontario communities.',
  paragraphs: [
    'Grascan has been building in Ontario since 1987. Grascan Build continues that commitment by prioritizing Ontario-based subcontractors, suppliers, materials and workers wherever possible.',
    'Many public-sector owners now give preference to Ontario businesses in their procurement. When you prequalify, tell us where your business is based and where your materials come from, so we can build tenders that meet Buy Ontario requirements and keep investment in the province.',
  ],
};

/** Experiencia relacionada que se pide en los tenders (estaciones y civil). Los alcances viven en sections.ts (stationExperience). */
export const tenderExperience = {
  title: 'Station & Civil Experience',
  text: 'When we prequalify trade partners and assemble tender packages, related experience matters: transit stations, work in active transportation corridors, civil and site works, and building work in operating facilities. Tell us about the projects that show it.',
};

/* ------------------------------------------------------------------ */
/*  BECOME A SUPPLIER / TRADE PARTNER (formulario CCDC 11)             */
/* ------------------------------------------------------------------ */
export const becomePartner = {
  title: 'Become a Supplier / Trade Partner',
  lead: 'Submit your CCDC 11 Contractor’s Qualification Statement and company details. Your request goes directly to our estimating team, who will add you to the bidders list for your trade.',
  ccdc: {
    title: 'What is a CCDC 11?',
    text: 'The CCDC 11 Contractor’s Qualification Statement is the standard Canadian form for prequalifying contractors and subcontractors. It covers your company information, key personnel, financial and bonding references, insurance, health and safety record, and completed projects.',
    link: 'https://www.ccdc.org/',
  },
  types: ['Subcontractor', 'Supplier', 'Subcontractor & supplier', 'Consultant / service provider'],
  trades: [
    'Site work & excavation',
    'Concrete & formwork',
    'Masonry',
    'Structural steel & miscellaneous metals',
    'Carpentry & millwork',
    'Roofing & waterproofing',
    'Curtain wall, glazing & cladding',
    'Doors, frames & hardware',
    'Drywall & acoustics',
    'Flooring, tile & painting',
    'Specialties & signage',
    'Elevators & escalators',
    'Mechanical & plumbing',
    'Fire protection',
    'Electrical & communications',
    'Rail, track & transit systems',
    'Landscaping',
    'Other',
  ],
  serviceAreas: ['City of Toronto', 'Greater Toronto Area', 'Southern Ontario', 'All of Ontario'],
  diverse: [
    'Indigenous-owned',
    'Women-owned',
    'Black-owned',
    'Racialized-owned',
    'Owned by persons with disabilities',
    'Veteran-owned',
    '2SLGBTQI+-owned',
    'Social enterprise',
    'Prefer not to say',
  ],
  maxFileMb: 16,
};

/* ------------------------------------------------------------------ */
/*  TENDER OPPORTUNITIES                                               */
/* ------------------------------------------------------------------ */
export const tendersCopy = {
  title: 'Tender Opportunities',
  lead: 'Current tenders open to subcontractors and suppliers. Contact the estimator listed on a tender to be included in the bid, or prequalify to be invited to future opportunities in your trade.',
  empty: 'There are no open tenders at this time. Prequalify as a trade partner and we will invite you to future opportunities in your trade.',
};

/* ------------------------------------------------------------------ */
/*  OUR COMMITMENT (hub, referencia Matheson)                          */
/* ------------------------------------------------------------------ */
export const commitmentPage = {
  title: 'Our Commitment',
  lead: 'We see ourselves as builders of relationships: with our people, our trade partners, our clients and the communities where we work, through safe work practices and respect for the environment.',
  sections: [
    {
      id: 'safety',
      title: 'Safety',
      teaser: 'No project objective takes precedence over the health and safety of the people involved.',
      paragraphs: [
        'Safety is the most important commitment we make. It is planned into every project before work begins, and it is shared by everyone on site: management, supervisors, employees, subcontractors and visitors.',
      ],
      href: '/health-safety',
      cta: 'Our safety program',
    },
    {
      id: 'dei',
      title: dei.title,
      teaser: 'Equitable opportunities, an inclusive workplace and respect for the diversity of the people who build with us.',
      paragraphs: dei.paragraphs,
      href: '/subcontractors#dei',
      cta: 'DEI for tenders',
    },
    {
      id: 'buy-ontario',
      title: buyOntario.title,
      teaser: 'Prioritizing Ontario subcontractors, suppliers, materials and workers wherever possible.',
      paragraphs: buyOntario.paragraphs,
      href: '/subcontractors#buy-ontario',
      cta: 'Buy Ontario for tenders',
    },
    {
      id: 'community',
      title: 'Community',
      teaser: 'Building with care for the neighbourhoods and people around our sites.',
      paragraphs: [
        'Our projects take place in communities where people live, work and travel. We plan our work to limit disruption, keep neighbours informed and leave every site better than we found it, and we support local hiring and apprenticeship opportunities where projects allow.',
      ],
    },
    {
      id: 'ethics',
      title: 'Ethics & Integrity',
      teaser: 'Straightforward communication and responsible decision-making.',
      paragraphs: [
        'We tender fairly, keep our commitments to clients and trade partners, and expect the same honesty and accountability from everyone who represents Grascan Build.',
      ],
    },
    {
      id: 'environment',
      title: 'Environment & Sustainability',
      teaser: 'Responsible construction that respects the surrounding environment.',
      paragraphs: [
        'We incorporate appropriate environmental controls, waste management, spill prevention and hazardous-material procedures into project planning, and we work with owners and consultants to meet the sustainability goals of each project.',
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      teaser: 'Serving everyone, including people with disabilities.',
      paragraphs: [
        'Grascan Build is committed to meeting the needs of people with disabilities in a timely manner, in line with the Accessibility for Ontarians with Disabilities Act (AODA). If you need information in an accessible format, please contact us.',
      ],
    },
  ],
};
