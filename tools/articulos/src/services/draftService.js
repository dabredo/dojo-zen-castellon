import fs from 'node:fs/promises';
import path from 'node:path';
import {
  parseMarkdownPost,
  serializeMarkdownPost,
  sanitizeSlug,
} from '../schema/blogSchema.js';

/**
 * Inicializa o actualiza una carpeta de borrador en `DRAFTS_DIR/<translationKey>/`
 * con `ca.md`, `es.md` y `draft-meta.json`.
 */
export async function saveDraftMeta(draftDir, meta) {
  await fs.mkdir(draftDir, { recursive: true });
  await fs.writeFile(
    path.join(draftDir, 'draft-meta.json'),
    JSON.stringify(meta, null, 2) + '\n',
    'utf8'
  );
}

export async function loadDraftMeta(draftDir) {
  const raw = await fs.readFile(path.join(draftDir, 'draft-meta.json'), 'utf8');
  return JSON.parse(raw);
}

/**
 * Lee los archivos `ca.md` y `es.md` directamente desde disco (para recoger ediciones manuales).
 */
export async function readDraftPostsFromDisk(draftDir) {
  const caPath = path.join(draftDir, 'ca.md');
  const esPath = path.join(draftDir, 'es.md');
  const [caRaw, esRaw] = await Promise.all([
    fs.readFile(caPath, 'utf8'),
    fs.readFile(esPath, 'utf8'),
  ]);
  return {
    caPath,
    esPath,
    caRaw,
    esRaw,
    ca: parseMarkdownPost(caRaw),
    es: parseMarkdownPost(esRaw),
  };
}

/**
 * Actualiza los campos de imagen en ambos archivos `.md` leyendo primero su contenido actual en disco.
 */
export async function updateImageFieldsInDrafts({
  draftDir,
  heroImage,
  width,
  height,
}) {
  const { caPath, esPath, ca, es } = await readDraftPostsFromDisk(draftDir);

  const caUpdated = serializeMarkdownPost(
    {
      ...ca.frontmatter,
      heroImage,
      heroImageWidth: width,
      heroImageHeight: height,
    },
    ca.body
  );

  const esUpdated = serializeMarkdownPost(
    {
      ...es.frontmatter,
      heroImage,
      heroImageWidth: width,
      heroImageHeight: height,
    },
    es.body
  );

  await Promise.all([
    fs.writeFile(caPath, caUpdated, 'utf8'),
    fs.writeFile(esPath, esUpdated, 'utf8'),
  ]);
}

/**
 * Resuelve las rutas finales del repo a partir de `draft-meta.json` y el frontmatter actual.
 */
export function buildRepoTargets(meta) {
  const caSlug = sanitizeSlug(meta.caSlug);
  const esSlug = sanitizeSlug(meta.esSlug);
  const translationKey = sanitizeSlug(meta.translationKey || esSlug || caSlug);
  const imageFileName = meta.imageFileName || `${translationKey}.webp`;

  return {
    caSlug,
    esSlug,
    translationKey,
    caRepoPath: `src/content/blog/ca/${caSlug}.md`,
    esRepoPath: `src/content/blog/es/${esSlug}.md`,
    imageRepoPath: `public/images/blog/${imageFileName}`,
    heroImageUrl: `/images/blog/${imageFileName}`,
  };
}

/**
 * Lista los borradores locales válidos en `DRAFTS_DIR`, ordenados del más reciente al más antiguo.
 */
export async function listLocalDrafts(draftsDir) {
  let entries;
  try {
    entries = await fs.readdir(draftsDir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }

  const drafts = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const draftDir = path.join(draftsDir, entry.name);

    try {
      const [meta, posts, esStat] = await Promise.all([
        loadDraftMeta(draftDir),
        readDraftPostsFromDisk(draftDir),
        fs.stat(path.join(draftDir, 'es.md')),
      ]);

      const targets = buildRepoTargets(meta);
      const imageFileName = path.basename(targets.imageRepoPath);
      let hasImage = false;
      try {
        await fs.access(path.join(draftDir, imageFileName));
        hasImage = true;
      } catch {
        hasImage = false;
      }

      drafts.push({
        key: entry.name,
        draftDir,
        title: posts.es.frontmatter.title || posts.ca.frontmatter.title || entry.name,
        pubDate: posts.es.frontmatter.pubDate || '',
        hasImage,
        imageFileName,
        isEditMode: Boolean(posts.es.frontmatter.updatedDate || meta.isEditMode),
        updatedAtMs: esStat.mtimeMs,
      });
    } catch {
      // Ignora carpetas incompletas o que no sean borradores válidos
    }
  }

  return drafts.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
}

/**
 * Crea un borrador vacío (ca.md, es.md y draft-meta.json) listo para editar manualmente.
 */
export async function createEmptyDraft({ draftsDir, title }) {
  const baseSlug = sanitizeSlug(title, 'articulo');
  let translationKey = baseSlug;
  let draftDir = path.join(draftsDir, translationKey);
  let suffix = 2;

  while (true) {
    try {
      await fs.access(draftDir);
      translationKey = `${baseSlug}-${suffix}`;
      draftDir = path.join(draftsDir, translationKey);
      suffix += 1;
    } catch {
      break;
    }
  }

  const imageFileName = `${translationKey}.webp`;
  const today = new Date().toISOString().slice(0, 10);

  const caContent = serializeMarkdownPost(
    {
      title,
      description: 'Resum breu de l’article.',
      pubDate: today,
      lang: 'ca',
      translationKey,
      heroImage: `/images/blog/${imageFileName}`,
      heroImageAlt: title,
    },
    'Escriu aquí el contingut de l’article en català.\n'
  );

  const esContent = serializeMarkdownPost(
    {
      title,
      description: 'Resumen breve del artículo.',
      pubDate: today,
      lang: 'es',
      translationKey,
      heroImage: `/images/blog/${imageFileName}`,
      heroImageAlt: title,
    },
    'Escribe aquí el contenido del artículo en castellano.\n'
  );

  await fs.mkdir(draftDir, { recursive: true });
  await Promise.all([
    fs.writeFile(path.join(draftDir, 'ca.md'), caContent, 'utf8'),
    fs.writeFile(path.join(draftDir, 'es.md'), esContent, 'utf8'),
    saveDraftMeta(draftDir, {
      caSlug: translationKey,
      esSlug: translationKey,
      translationKey,
      imageFileName,
    }),
  ]);

  return {
    draftDir,
    translationKey,
    caSlug: translationKey,
    esSlug: translationKey,
    imageFileName,
  };
}

/**
 * Elimina de disco la carpeta de un borrador local.
 */
export async function deleteDraftDir(draftDir) {
  await fs.rm(draftDir, { recursive: true, force: true });
}
