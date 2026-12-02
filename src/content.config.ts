import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sectors, deliveryModels } from './site.config';

const variant = z.enum(['tower', 'midrise', 'bridge', 'warehouse', 'campus', 'hospital', 'plant', 'road']);

/**
 * Proyectos: un archivo .md por proyecto en src/content/projects.
 * `cover` y `gallery` aceptan imágenes locales (src/assets/...) que Astro
 * optimiza automáticamente a AVIF/WebP. Si se omiten, se usa el placeholder.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      sector: z.enum(sectors),
      location: z.string(),
      client: z.string(),
      year: z.number(),
      status: z.enum(['Completed', 'In progress', 'Pre-construction']),
      value: z.string().optional(),
      size: z.string().optional(),
      delivery: z.string(),
      /** Modelos de entrega para "Related projects" (slugs: general-contracting, construction-management, design-build, alternative-project-delivery). */
      models: z.array(z.enum(deliveryModels)).default([]),
      services: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      cover: image().optional(),
      gallery: z.array(z.object({ src: image().optional(), caption: z.string(), variant: variant.optional() })).default([]),
      video: z.url().optional(),
      variant: variant.optional(),
      facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(),
      date: z.coerce.date(),
      category: z.enum(['Project Updates', 'Company News', 'Industry Insights', 'People & Culture', 'Community']),
      author: z.string().default('Communications Team'),
      cover: image().optional(),
      variant: variant.optional(),
    }),
});

/**
 * Tender Opportunities (Subcontractors): un archivo .md por tender en src/content/tenders.
 * Pensado para que un administrador interno lo edite desde el panel /admin (Decap CMS, ver README),
 * sin tocar código. Un tender cuya fecha de cierre ya pasó se muestra como cerrado automáticamente.
 */
const tenders = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tenders' }),
  schema: z.object({
    title: z.string(),
    location: z.string(),
    sector: z.enum(sectors).optional(),
    owner: z.string().optional(),
    /** Paquetes / oficios que se licitan. */
    packages: z.array(z.string()).default([]),
    /** Fecha y hora de cierre (hora de Toronto), p. ej. 2027-01-15T14:00. */
    closing: z.coerce.date(),
    /** Open (por defecto), Closed o Awarded; si la fecha de cierre pasó se muestra como Closed. */
    status: z.enum(['Open', 'Closed', 'Awarded']).default('Open'),
    siteMeeting: z.string().optional(),
    estimator: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    /** Enlace a los documentos de licitación (Procore, SharePoint, Dropbox…). */
    documents: z.string().optional(),
    /** Requisitos de DEI / Buy Ontario / experiencia del tender, si los hay. */
    requirements: z.array(z.string()).default([]),
    /** true = ficha de ejemplo para el prototipo: borrarla cuando haya tenders reales. */
    example: z.boolean().default(false),
  }),
});

export const collections = { projects, news, tenders };
