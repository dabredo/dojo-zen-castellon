import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import {
  sanitizeSlug,
  isValidSlug,
  detectSuspiciousMarkdown,
  validatePostPair,
  serializeMarkdownPost,
} from '../src/schema/blogSchema.js';
import { cleanInputPath, processHeroImage } from '../src/services/imageService.js';
import {
  createEmptyDraft,
  deleteDraftDir,
  listLocalDrafts,
  saveDraftMeta,
} from '../src/services/draftService.js';

test('sanitizeSlug limpia acentos, barras y path traversal', () => {
  assert.equal(sanitizeSlug('Día Mundial de la Meditació!'), 'dia-mundial-de-la-meditacio');
  assert.equal(sanitizeSlug('../../etc/passwd'), 'etc-passwd');
  assert.equal(sanitizeSlug('..'), 'articulo');
  assert.equal(isValidSlug('el-taoisme'), true);
  assert.equal(isValidSlug('el/taoisme'), false);
});

test('detectSuspiciousMarkdown avisa de negritas rotas, puntos sueltos y enlaces vacíos', () => {
  const warnings = detectSuspiciousMarkdown(
    'Ens reunirem cap a les 11:30 **d**elmatí.\n\nMira [aquí]()\n\n.'
  );
  assert.equal(warnings.length, 3);
});

test('validatePostPair valida frontmatter correcto y detecta translationKey distinto', () => {
  const caRaw = serializeMarkdownPost(
    {
      title: 'El taoisme',
      description: 'Resum en català.',
      pubDate: '2026-12-18',
      lang: 'ca',
      translationKey: 'el-taoismo',
      heroImage: '/images/blog/el-taoismo.webp',
      heroImageAlt: 'El taoisme',
      heroImageWidth: 1024,
      heroImageHeight: 768,
    },
    'Text en català.'
  );

  const esRaw = serializeMarkdownPost(
    {
      title: 'El taoísmo',
      description: 'Resumen en castellano.',
      pubDate: '2026-12-18',
      lang: 'es',
      translationKey: 'el-taoismo',
      heroImage: '/images/blog/el-taoismo.webp',
      heroImageAlt: 'El taoísmo',
      heroImageWidth: 1024,
      heroImageHeight: 768,
    },
    'Texto en castellano.'
  );

  const res = validatePostPair({
    caRaw,
    esRaw,
    caSlug: 'el-taoisme',
    esSlug: 'el-taoismo',
    imageExists: true,
    expectedImagePath: '/images/blog/el-taoismo.webp',
  });

  assert.equal(res.ca.data.lang, 'ca');
  assert.equal(res.es.data.lang, 'es');
  assert.equal(res.warnings.length, 0);

  const esMismatch = esRaw.replace('el-taoismo', 'otra-clave');
  assert.throws(
    () =>
      validatePostPair({
        caRaw,
        esRaw: esMismatch,
        caSlug: 'el-taoisme',
        esSlug: 'el-taoismo',
        imageExists: true,
        expectedImagePath: '/images/blog/el-taoismo.webp',
      }),
    /translationKey no coincide/
  );
});

test('cleanInputPath limpia comillas de rutas arrastradas', () => {
  assert.equal(cleanInputPath("'/home/user/Mi Foto.png'"), '/home/user/Mi Foto.png');
  assert.equal(cleanInputPath('"/tmp/imagen.jpg"'), '/tmp/imagen.jpg');
});

test('processHeroImage convierte a WebP, redimensiona y rechaza archivos falsos', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'articulos-test-'));
  try {
    const inputPng = path.join(tmpDir, 'grande.png');
    const outputWebp = path.join(tmpDir, 'salida.webp');
    const fakeImg = path.join(tmpDir, 'falsa.png');

    await sharp({
      create: {
        width: 1600,
        height: 1200,
        channels: 3,
        background: { r: 120, g: 140, b: 130 },
      },
    })
      .png()
      .toFile(inputPng);

    const info = await processHeroImage({ inputPath: inputPng, outputPath: outputWebp });
    assert.equal(info.width, 1024);
    assert.equal(info.height, 768);
    assert.ok(info.sizeBytes > 0);

    await fs.writeFile(fakeImg, 'no soy una imagen', 'utf8');
    await assert.rejects(
      () => processHeroImage({ inputPath: fakeImg, outputPath: outputWebp }),
      /no parece ser una imagen válida/
    );
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('listLocalDrafts lista borradores válidos e ignora carpetas incompletas', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'articulos-drafts-'));
  try {
    const draft1 = path.join(tmpDir, 'primer-borrador');
    const draft2 = path.join(tmpDir, 'segundo-borrador');
    const broken = path.join(tmpDir, 'carpeta-vacia');

    await fs.mkdir(draft1, { recursive: true });
    await fs.mkdir(draft2, { recursive: true });
    await fs.mkdir(broken, { recursive: true });

    const makeMd = (title, lang, key) =>
      serializeMarkdownPost(
        {
          title,
          description: 'Descripción',
          pubDate: '2026-12-18',
          lang,
          translationKey: key,
          heroImage: `/images/blog/${key}.webp`,
          heroImageAlt: title,
        },
        'Cuerpo del artículo.'
      );

    await saveDraftMeta(draft1, {
      caSlug: 'primer-borrador',
      esSlug: 'primer-borrador',
      translationKey: 'primer-borrador',
      imageFileName: 'primer-borrador.webp',
    });
    await fs.writeFile(path.join(draft1, 'ca.md'), makeMd('Primer esborrany', 'ca', 'primer-borrador'));
    await fs.writeFile(path.join(draft1, 'es.md'), makeMd('Primer borrador', 'es', 'primer-borrador'));
    await fs.writeFile(path.join(draft1, 'primer-borrador.webp'), 'fake-webp');

    await saveDraftMeta(draft2, {
      caSlug: 'segon-borrador',
      esSlug: 'segundo-borrador',
      translationKey: 'segundo-borrador',
      imageFileName: 'segundo-borrador.webp',
    });
    await fs.writeFile(path.join(draft2, 'ca.md'), makeMd('Segon esborrany', 'ca', 'segundo-borrador'));
    await fs.writeFile(path.join(draft2, 'es.md'), makeMd('Segundo borrador', 'es', 'segundo-borrador'));

    const drafts = await listLocalDrafts(tmpDir);
    assert.equal(drafts.length, 2);

    const byKey = Object.fromEntries(drafts.map((d) => [d.key, d]));
    assert.equal(byKey['primer-borrador'].title, 'Primer borrador');
    assert.equal(byKey['primer-borrador'].hasImage, true);
    assert.equal(byKey['segundo-borrador'].title, 'Segundo borrador');
    assert.equal(byKey['segundo-borrador'].hasImage, false);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('createEmptyDraft crea archivos válidos y evita colisiones de carpeta', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'articulos-empty-'));
  try {
    const first = await createEmptyDraft({
      draftsDir: tmpDir,
      title: 'Mi primer artículo',
    });
    assert.equal(first.translationKey, 'mi-primer-articulo');

    const second = await createEmptyDraft({
      draftsDir: tmpDir,
      title: 'Mi primer artículo',
    });
    assert.equal(second.translationKey, 'mi-primer-articulo-2');

    const drafts = await listLocalDrafts(tmpDir);
    assert.equal(drafts.length, 2);

    await deleteDraftDir(first.draftDir);
    const remaining = await listLocalDrafts(tmpDir);
    assert.equal(remaining.length, 1);
    assert.equal(remaining[0].key, 'mi-primer-articulo-2');
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});
