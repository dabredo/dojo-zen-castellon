import { confirm, input, select } from '@inquirer/prompts';
import { loadConfig } from '../config/env.js';
import {
  createEmptyDraft,
  deleteDraftDir,
  listLocalDrafts,
} from '../services/draftService.js';
import { runEditarCommand } from './editar.js';
import { runDraftMenu } from './menu.js';

export async function runBorradoresCommand({ watch = false } = {}) {
  const config = loadConfig({ requireGithub: false });

  while (true) {
    const drafts = await listLocalDrafts(config.draftsDir);

    if (drafts.length === 0) {
      console.log(`No hay borradores guardados en: ${config.draftsDir}`);
    }

    const choice = await select({
      message:
        drafts.length > 0
          ? 'Elige un borrador o una acción:'
          : '¿Qué quieres hacer?',
      choices: [
        ...drafts.map((draft) => ({
          name: `${draft.title} (${draft.key})${draft.hasImage ? '' : ' [sin imagen]'}`,
          value: { type: 'draft', draft },
        })),
        { name: '+ Crear un nuevo artículo', value: { type: 'create' } },
        { name: '✎ Editar un artículo ya publicado', value: { type: 'edit_published' } },
        ...(drafts.length > 0
          ? [{ name: '- Borrar un borrador', value: { type: 'delete' } }]
          : []),
        { name: 'Salir', value: { type: 'exit' } },
      ],
    });

    if (choice.type === 'exit') {
      return;
    }

    if (choice.type === 'edit_published') {
      try {
        await runEditarCommand({ watch });
      } catch (err) {
        if (err?.name === 'ExitPromptError') throw err;
        console.error(`\nError al editar artículo publicado: ${err.message}\n`);
      }
      continue;
    }

    if (choice.type === 'delete') {
      const target = await select({
        message: '¿Qué borrador quieres borrar?',
        choices: [
          ...drafts.map((draft) => ({
            name: `${draft.title} (${draft.key})`,
            value: draft,
          })),
          { name: 'Cancelar', value: null },
        ],
      });

      if (!target) continue;

      const confirmed = await confirm({
        message: `¿Seguro que quieres borrar "${target.title}" (${target.draftDir})? Esta acción no se puede deshacer.`,
        default: false,
      });

      if (confirmed) {
        await deleteDraftDir(target.draftDir);
        console.log(`\nBorrador eliminado: ${target.draftDir}\n`);
      }
      continue;
    }

    if (choice.type === 'create') {
      const title = (
        await input({
          message: 'Nombre o título provisional del nuevo artículo:',
          validate: (val) => (val.trim().length > 0 ? true : 'Escribe un nombre.'),
        })
      ).trim();

      const created = await createEmptyDraft({
        draftsDir: config.draftsDir,
        title,
      });

      console.log(`\nBorrador creado en: ${created.draftDir}`);
      console.log('Puedes editar ca.md y es.md en tu editor de Markdown, añadir la imagen, previsualizar y publicar.\n');

      await runDraftMenu({
        draftDir: created.draftDir,
        config,
        watchPreview: watch,
        isEditMode: false,
      });
      return;
    }

    const selected = choice.draft;
    console.log(`\nAbriendo borrador: ${selected.draftDir}`);

    await runDraftMenu({
      draftDir: selected.draftDir,
      config,
      watchPreview: watch,
      isEditMode: selected.isEditMode,
    });
    return;
  }
}
