import { z } from 'zod';
import matter from 'gray-matter';

/**
 * Esquema Zod espejo de `src/content.config.ts` en el blog Astro.
 */
export const blogFrontmatterSchema = z.object({
  title: z.string().min(1, 'El título es obligatorio'),
  description: z.string().min(1, 'La descripción es obligatoria'),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  lang: z.enum(['es', 'ca']),
  translationKey: z.string().min(1).optional(),
  author: z.string().default('Dojo Zen Castelló'),
  heroImage: z.string().optional(),
  heroImageAlt: z.string().optional(),
  heroImageWidth: z.number().int().positive().optional(),
  heroImageHeight: z.number().int().positive().optional(),
  tags: z.array(z.string()).default([]),
});

/**
 * Sanea cualquier texto para convertirlo en un slug seguro (`a-z0-9-`),
 * eliminando acentos, barras, secuencias `..` y caracteres especiales.
 */
export function sanitizeSlug(input, fallback = 'articulo') {
  if (!input || typeof input !== 'string') return fallback;
  const normalized = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!normalized || normalized === '.' || normalized === '..') {
    return fallback;
  }
  return normalized;
}

/**
 * Comprueba que un slug ya está estrictamente limpio (`^[a-z0-9-]+$`).
 */
export function isValidSlug(slug) {
  return typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

/**
 * Parsea un archivo Markdown con frontmatter YAML.
 */
export function parseMarkdownPost(rawContent) {
  const parsed = matter(rawContent);
  return {
    frontmatter: parsed.data,
    body: parsed.content.trim(),
  };
}

/**
 * Serializa frontmatter y cuerpo Markdown manteniendo formato limpio (fechas YYYY-MM-DD).
 */
export function serializeMarkdownPost(frontmatter, body) {
  const cleanFm = { ...frontmatter };
  if (cleanFm.pubDate instanceof Date) {
    cleanFm.pubDate = cleanFm.pubDate.toISOString().slice(0, 10);
  }
  if (cleanFm.updatedDate instanceof Date) {
    cleanFm.updatedDate = cleanFm.updatedDate.toISOString().slice(0, 10);
  }
  // Evitar claves undefined en YAML
  for (const key of Object.keys(cleanFm)) {
    if (cleanFm[key] === undefined) {
      delete cleanFm[key];
    }
  }
  const normalizedBody = body.trim();
  return matter.stringify(`${normalizedBody}\n`, cleanFm);
}

/**
 * Detecta patrones de Markdown sospechosos en el cuerpo del artículo.
 * Devuelve una lista de advertencias legibles para la usuaria.
 */
export function detectSuspiciousMarkdown(body) {
  const warnings = [];
  if (!body || !body.trim()) {
    warnings.push('El cuerpo del artículo está vacío.');
    return warnings;
  }

  // Negritas o cursivas pegadas a letras sin espacio (ej. **d**elmatí)
  const brokenBoldMatches = body.match(/\p{L}\*\*|\*\*\p{L}+\*\*\p{L}/gu);
  if (brokenBoldMatches) {
    warnings.push(
      `Posibles negritas mal cerradas o en mitad de palabra: ${brokenBoldMatches.slice(0, 3).join(', ')}`
    );
  }

  // Líneas con un punto suelto o puntuación huérfana
  const lines = body.split('\n');
  lines.forEach((line, idx) => {
    if (/^\s*[.,;:]\s*$/.test(line)) {
      warnings.push(`Línea ${idx + 1} contiene solo un signo de puntuación suelto ("${line.trim()}").`);
    }
  });

  // Enlaces Markdown vacíos o rotos: [texto]() o [texto](sin-esquema)
  const emptyLinks = body.match(/\[[^\]]*\]\(\s*\)/g);
  if (emptyLinks) {
    warnings.push(`Enlaces Markdown con URL vacía: ${emptyLinks.join(', ')}`);
  }

  // Corchetes desbalanceados en enlaces [texto](url
  const unclosedLink = body.match(/\[[^\]]+\]\([^)\s]*$/gm);
  if (unclosedLink) {
    warnings.push('Parece haber un enlace Markdown sin cerrar paréntesis.');
  }

  return warnings;
}

/**
 * Valida la pareja bilingüe (ca + es) antes de publicar.
 * Lanza un Error descriptivo si hay fallos bloqueantes y devuelve advertencias no bloqueantes.
 */
export function validatePostPair({
  caRaw,
  esRaw,
  caSlug,
  esSlug,
  imageExists,
  expectedImagePath,
}) {
  if (!isValidSlug(caSlug)) {
    throw new Error(`El slug en catalán no es válido: "${caSlug}". Solo se permiten a-z, 0-9 y guiones.`);
  }
  if (!isValidSlug(esSlug)) {
    throw new Error(`El slug en castellano no es válido: "${esSlug}". Solo se permiten a-z, 0-9 y guiones.`);
  }

  const caParsed = parseMarkdownPost(caRaw);
  const esParsed = parseMarkdownPost(esRaw);

  const caResult = blogFrontmatterSchema.safeParse(caParsed.frontmatter);
  if (!caResult.success) {
    throw new Error(
      `Frontmatter inválido en catalán (ca):\n${caResult.error.issues
        .map((i) => `- ${i.path.join('.')}: ${i.message}`)
        .join('\n')}`
    );
  }

  const esResult = blogFrontmatterSchema.safeParse(esParsed.frontmatter);
  if (!esResult.success) {
    throw new Error(
      `Frontmatter inválido en castellano (es):\n${esResult.error.issues
        .map((i) => `- ${i.path.join('.')}: ${i.message}`)
        .join('\n')}`
    );
  }

  const caData = caResult.data;
  const esData = esResult.data;

  if (caData.lang !== 'ca') {
    throw new Error(`El artículo en catalán debe tener lang: "ca" (tiene "${caData.lang}").`);
  }
  if (esData.lang !== 'es') {
    throw new Error(`El artículo en castellano debe tener lang: "es" (tiene "${esData.lang}").`);
  }

  if (!caData.translationKey || !esData.translationKey) {
    throw new Error('Ambos artículos deben tener translationKey definido.');
  }
  if (caData.translationKey !== esData.translationKey) {
    throw new Error(
      `translationKey no coincide: ca="${caData.translationKey}" vs es="${esData.translationKey}".`
    );
  }

  if (!imageExists) {
    throw new Error('Falta la imagen optimizada (.webp) del artículo.');
  }
  if (caData.heroImage !== expectedImagePath || esData.heroImage !== expectedImagePath) {
    throw new Error(
      `heroImage debe apuntar a "${expectedImagePath}" en ambos idiomas (ca="${caData.heroImage}", es="${esData.heroImage}").`
    );
  }

  const warnings = [
    ...detectSuspiciousMarkdown(caParsed.body).map((w) => `[CA] ${w}`),
    ...detectSuspiciousMarkdown(esParsed.body).map((w) => `[ES] ${w}`),
  ];

  return {
    ca: { data: caData, body: caParsed.body },
    es: { data: esData, body: esParsed.body },
    warnings,
  };
}
