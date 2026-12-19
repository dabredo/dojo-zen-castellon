import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { select, input, confirm } from '@inquirer/prompts';
import {
  sanitizeSlug,
  serializeMarkdownPost,
  validatePostPair,
} from '../schema/blogSchema.js';
import {
  loadDraftMeta,
  saveDraftMeta,
  readDraftPostsFromDisk,
  updateImageFieldsInDrafts,
  buildRepoTargets,
  deleteDraftDir,
} from '../services/draftService.js';
import { processHeroImage } from '../services/imageService.js';
import { buildPreviewHtml, openWithXdg } from '../services/previewService.js';
import { checkExistingRepoPaths, publishAtomicCommit } from '../services/githubService.js';

function openInEditor(filePath) {
  const editor = process.env.EDITOR?.trim();
  if (editor) {
    spawnSync(editor, [filePath], { stdio: 'inherit', shell: true });
  } else {
    openWithXdg(filePath).catch((err) => {
      console.error(`No se pudo abrir el archivo: ${err.message}`);
    });
  }
}

export async function promptAndProcessImage({ draftDir, imageFileName }) {
  const imagePath = path.join(draftDir, imageFileName);

  while (true) {
    const rawInput = await input({
      message: 'Ruta de la imagen generada (puedes arrastrar el archivo aquí, o escribe "saltar"):',
    });

    if (rawInput.trim().toLowerCase() === 'saltar') {
      return null;
    }

    try {
      const result = await processHeroImage({
        inputPath: rawInput,
        outputPath: imagePath,
      });

      await updateImageFieldsInDrafts({
        draftDir,
        heroImage: `/images/blog/${imageFileName}`,
        width: result.width,
        height: result.height,
      });

      console.log(
        `Imagen optimizada guardada (${result.width}x${result.height} px, ${(result.sizeBytes / 1024).toFixed(1)} KB).`
      );
      return result;
    } catch (err) {
      console.error(`Error con la imagen: ${err.message}`);
    }
  }
}

/**
 * Menú interactivo compartido para `nuevo` y `editar`.
 */
export async function runDraftMenu({ draftDir, config, watchPreview = false, isEditMode = false }) {
  let meta = await loadDraftMeta(draftDir);
  let targets = buildRepoTargets(meta);
  const imageLocalPath = path.join(draftDir, path.basename(targets.imageRepoPath));
  const previewHtmlPath = path.join(draftDir, 'preview.html');

  let watcher = null;
  if (watchPreview) {
    await buildPreviewHtml({
      caPath: path.join(draftDir, 'ca.md'),
      esPath: path.join(draftDir, 'es.md'),
      imagePath: imageLocalPath,
      previewHtmlPath,
      autoReload: true,
    });
    watcher = fs.watch(draftDir, async (_event, filename) => {
      if (filename === 'ca.md' || filename === 'es.md' || filename?.endsWith('.webp')) {
        try {
          await buildPreviewHtml({
            caPath: path.join(draftDir, 'ca.md'),
            esPath: path.join(draftDir, 'es.md'),
            imagePath: imageLocalPath,
            previewHtmlPath,
            autoReload: true,
          });
        } catch {
          // Ignorar lecturas parciales mientras el editor guarda
        }
      }
    });
  }

  try {
    while (true) {
      const action = await select({
        message: '¿Qué quieres hacer ahora?',
        choices: [
          { name: '1) Abrir el artículo en el editor (ca.md / es.md)', value: 'edit' },
          { name: '2) Ver o cambiar la imagen', value: 'image' },
          { name: '3) Previsualizar en el navegador', value: 'preview' },
          { name: '4) Cambiar slugs / URLs (ca / es)', value: 'slugs' },
          { name: '5) Publicar en el blog (GitHub)', value: 'publish' },
          { name: '6) Borrar este borrador', value: 'delete' },
          { name: '7) Salir (el borrador queda guardado)', value: 'exit' },
        ],
      });

      if (action === 'exit') {
        console.log(`Borrador guardado en: ${draftDir}`);
        break;
      }

      if (action === 'delete') {
        const confirmed = await confirm({
          message: `¿Seguro que quieres borrar el borrador (${draftDir})? Esta acción no se puede deshacer.`,
          default: false,
        });
        if (!confirmed) continue;

        await deleteDraftDir(draftDir);
        console.log(`Borrador eliminado: ${draftDir}`);
        break;
      }

      if (action === 'edit') {
        const langChoice = await select({
          message: '¿Qué archivo quieres abrir?',
          choices: [
            { name: 'Català (ca.md)', value: path.join(draftDir, 'ca.md') },
            { name: 'Castellano (es.md)', value: path.join(draftDir, 'es.md') },
            { name: 'Volver', value: 'back' },
          ],
        });
        if (langChoice !== 'back') {
          openInEditor(langChoice);
        }
        continue;
      }

      if (action === 'image') {
        const hasImg = fs.existsSync(imageLocalPath);
        const imgAction = await select({
          message: hasImg ? 'Gestión de imagen:' : 'Todavía no hay imagen optimizada:',
          choices: [
            ...(hasImg ? [{ name: 'Ver la imagen actual', value: 'view' }] : []),
            { name: 'Cargar/reemplazar imagen desde un archivo', value: 'replace' },
            { name: 'Volver', value: 'back' },
          ],
        });

        if (imgAction === 'view') {
          try {
            await openWithXdg(imageLocalPath);
          } catch (err) {
            console.error(`No se pudo abrir la imagen (${imageLocalPath}): ${err.message}`);
          }
        } else if (imgAction === 'replace') {
          await promptAndProcessImage({
            draftDir,
            imageFileName: path.basename(targets.imageRepoPath),
          });
        }
        continue;
      }

      if (action === 'preview') {
        await buildPreviewHtml({
          caPath: path.join(draftDir, 'ca.md'),
          esPath: path.join(draftDir, 'es.md'),
          imagePath: imageLocalPath,
          previewHtmlPath,
          autoReload: watchPreview,
        });
        try {
          await openWithXdg(previewHtmlPath);
          console.log(`Vista previa abierta: ${previewHtmlPath}`);
        } catch (err) {
          console.error(`No se pudo abrir la vista previa (${previewHtmlPath}): ${err.message}`);
        }
        continue;
      }

      if (action === 'slugs') {
        const disk = await readDraftPostsFromDisk(draftDir);
        const suggestedCa = isEditMode
          ? targets.caSlug
          : sanitizeSlug(disk.ca.frontmatter.title, targets.caSlug);
        const suggestedEs = isEditMode
          ? targets.esSlug
          : sanitizeSlug(disk.es.frontmatter.title, targets.esSlug);

        const rawCaSlug = await input({
          message: 'Slug / URL en català (ca):',
          default: suggestedCa,
          validate: (val) => (val.trim().length > 0 ? true : 'Indica un slug.'),
        });
        const rawEsSlug = await input({
          message: 'Slug / URL en castellano (es):',
          default: suggestedEs,
          validate: (val) => (val.trim().length > 0 ? true : 'Indica un slug.'),
        });

        const caSlug = sanitizeSlug(rawCaSlug, suggestedCa);
        const esSlug = sanitizeSlug(rawEsSlug, suggestedEs);

        meta = { ...meta, caSlug, esSlug };
        await saveDraftMeta(draftDir, meta);
        targets = buildRepoTargets(meta);

        console.log(`\nSlugs actualizados:`);
        console.log(`- Català:     ${targets.caRepoPath}`);
        console.log(`- Castellano: ${targets.esRepoPath}\n`);
        continue;
      }

      if (action === 'publish') {
        if (!config.githubToken || !config.githubOwner || !config.githubRepo) {
          console.error('\nFaltan GITHUB_TOKEN, GITHUB_OWNER o GITHUB_REPO en .env para publicar.\n');
          continue;
        }

        // Releer siempre desde disco antes de validar y publicar
        const disk = await readDraftPostsFromDisk(draftDir);
        const imageExists = fs.existsSync(imageLocalPath);

        let validation;
        try {
          validation = validatePostPair({
            caRaw: disk.caRaw,
            esRaw: disk.esRaw,
            caSlug: targets.caSlug,
            esSlug: targets.esSlug,
            imageExists,
            expectedImagePath: targets.heroImageUrl,
          });
        } catch (err) {
          console.error(`\nNo se puede publicar todavía:\n${err.message}\n`);
          continue;
        }

        if (validation.warnings.length > 0) {
          console.warn('\nAvisos de formato Markdown:');
          for (const w of validation.warnings) {
            console.warn(`- ${w}`);
          }
          const continueWithWarnings = await confirm({
            message: '¿Quieres publicar igualmente con estos avisos?',
            default: false,
          });
          if (!continueWithWarnings) continue;
        }

        // Si estamos editando un artículo publicado, actualizar updatedDate automáticamente
        let finalCaRaw = disk.caRaw;
        let finalEsRaw = disk.esRaw;
        if (isEditMode) {
          const today = new Date().toISOString().slice(0, 10);
          finalCaRaw = serializeMarkdownPost(
            { ...disk.ca.frontmatter, updatedDate: today },
            disk.ca.body
          );
          finalEsRaw = serializeMarkdownPost(
            { ...disk.es.frontmatter, updatedDate: today },
            disk.es.body
          );
          await Promise.all([
            fsp.writeFile(disk.caPath, finalCaRaw, 'utf8'),
            fsp.writeFile(disk.esPath, finalEsRaw, 'utf8'),
          ]);
        }

        const existingPaths = await checkExistingRepoPaths({
          token: config.githubToken,
          owner: config.githubOwner,
          repo: config.githubRepo,
          branch: config.githubBranch,
          paths: [targets.caRepoPath, targets.esRepoPath, targets.imageRepoPath],
        });

        if (existingPaths.length > 0) {
          console.warn('\nEstos archivos ya existen en GitHub:');
          for (const p of existingPaths) console.warn(`- ${p}`);
          const overwrite = await confirm({
            message: '¿Confirmas sobrescribirlos en el repositorio?',
            default: isEditMode,
          });
          if (!overwrite) continue;
        }

        const imgStat = await fsp.stat(imageLocalPath);
        console.log('\n--- Resumen de publicación ---');
        console.log(`Repositorio: ${config.githubOwner}/${config.githubRepo} (${config.githubBranch})`);
        console.log(`1. ${targets.caRepoPath}`);
        console.log(`2. ${targets.esRepoPath}`);
        console.log(`3. ${targets.imageRepoPath} (${(imgStat.size / 1024).toFixed(1)} KB)`);
        console.log('------------------------------\n');

        const confirmPublish = await confirm({
          message: '¿Publicar ahora en un único commit?',
          default: false,
        });
        if (!confirmPublish) continue;

        const imageBuffer = await fsp.readFile(imageLocalPath);
        const commitMessage = isEditMode
          ? `blog: actualizar ${targets.esSlug}`
          : `blog: publicar ${targets.esSlug}`;

        console.log('Publicando en GitHub...');
        const result = await publishAtomicCommit({
          token: config.githubToken,
          owner: config.githubOwner,
          repo: config.githubRepo,
          branch: config.githubBranch,
          message: commitMessage,
          files: [
            { path: targets.caRepoPath, content: finalCaRaw },
            { path: targets.esRepoPath, content: finalEsRaw },
            { path: targets.imageRepoPath, content: imageBuffer },
          ],
        });

        await deleteDraftDir(draftDir);
        console.log(`\n¡Publicado correctamente en un único commit!`);
        console.log(`Commit: ${result.commitUrl || result.commitSha}`);
        console.log('Borrador local eliminado.');
        break;
      }
    }
  } finally {
    if (watcher) watcher.close();
  }
}
