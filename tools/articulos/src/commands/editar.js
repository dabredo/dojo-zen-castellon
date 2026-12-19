import fs from 'node:fs/promises';
import path from 'node:path';
import { input, select } from '@inquirer/prompts';
import { loadConfig } from '../config/env.js';
import {
  fetchPublishedPostPair,
  fetchPublishedSlugs,
} from '../services/githubService.js';
import { saveDraftMeta } from '../services/draftService.js';
import { runDraftMenu } from './menu.js';

export async function runEditarCommand({ slug, watch = false } = {}) {
  const config = loadConfig({ requireGithub: true });

  let targetSlug = slug?.trim() || '';
  if (!targetSlug) {
    console.log('\nConsultando artículos publicados en GitHub...');
    const slugs = await fetchPublishedSlugs({
      token: config.githubToken,
      owner: config.githubOwner,
      repo: config.githubRepo,
      branch: config.githubBranch,
    });

    if (slugs.length > 0) {
      const picked = await select({
        message: 'Elige el artículo publicado que quieres editar:',
        choices: [
          ...slugs.sort().map((s) => ({ name: s, value: s })),
          { name: '✎ Escribir slug o translationKey manualmente', value: '__manual__' },
          { name: 'Cancelar', value: null },
        ],
      });

      if (!picked) return;
      targetSlug = picked === '__manual__' ? '' : picked;
    }

    if (!targetSlug) {
      targetSlug = (
        await input({
          message: 'Slug o translationKey del artículo publicado que quieres editar:',
          validate: (val) => (val.trim().length > 0 ? true : 'Indica un slug.'),
        })
      ).trim();
    }
  }

  console.log(`\nDescargando "${targetSlug}" desde GitHub...`);
  const postPair = await fetchPublishedPostPair({
    token: config.githubToken,
    owner: config.githubOwner,
    repo: config.githubRepo,
    branch: config.githubBranch,
    slugOrKey: targetSlug,
  });

  if (!postPair.caRaw || !postPair.esRaw) {
    throw new Error(
      `El artículo no está completo en ambos idiomas en GitHub (ca=${Boolean(postPair.caRaw)}, es=${Boolean(postPair.esRaw)}).`
    );
  }

  const draftDir = path.join(config.draftsDir, postPair.translationKey);
  await fs.mkdir(draftDir, { recursive: true });

  const imageFileName = postPair.heroImage
    ? path.basename(postPair.heroImage)
    : `${postPair.translationKey}.webp`;

  await Promise.all([
    fs.writeFile(path.join(draftDir, 'ca.md'), postPair.caRaw, 'utf8'),
    fs.writeFile(path.join(draftDir, 'es.md'), postPair.esRaw, 'utf8'),
    saveDraftMeta(draftDir, {
      caSlug: postPair.caSlug,
      esSlug: postPair.esSlug,
      translationKey: postPair.translationKey,
      imageFileName,
    }),
  ]);

  if (postPair.imageBuffer) {
    await fs.writeFile(path.join(draftDir, imageFileName), postPair.imageBuffer);
  }

  console.log(`Borrador descargado en: ${draftDir}`);
  await runDraftMenu({
    draftDir,
    config,
    watchPreview: watch,
    isEditMode: true,
  });
}
