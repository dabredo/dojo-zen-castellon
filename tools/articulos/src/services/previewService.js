import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { marked } from 'marked';
import { parseMarkdownPost } from '../schema/blogSchema.js';

function escapeHtml(text = '') {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Genera el HTML de vista previa combinando CA y ES + la imagen local.
 */
export async function buildPreviewHtml({ caPath, esPath, imagePath, previewHtmlPath, autoReload = false }) {
  const [caRaw, esRaw] = await Promise.all([
    fsp.readFile(caPath, 'utf8'),
    fsp.readFile(esPath, 'utf8'),
  ]);

  const ca = parseMarkdownPost(caRaw);
  const es = parseMarkdownPost(esRaw);

  const caHtml = marked.parse(ca.body);
  const esHtml = marked.parse(es.body);
  const hasImage = imagePath && fs.existsSync(imagePath);
  const imageRel = hasImage ? path.basename(imagePath) : '';

  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  ${autoReload ? '<meta http-equiv="refresh" content="3" />' : ''}
  <title>Vista previa — ${escapeHtml(es.frontmatter.title || 'Artículo')}</title>
  <style>
    :root { color-scheme: light; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      background: #f8f6f1;
      color: #24211d;
      margin: 0;
      padding: 2rem 1rem 4rem;
      line-height: 1.7;
    }
    .wrap { max-width: 1120px; margin: 0 auto; }
    .banner {
      font-family: system-ui, sans-serif;
      font-size: 0.9rem;
      background: #ebe6dc;
      padding: 0.75rem 1rem;
      border-radius: 6px;
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .hero {
      text-align: center;
      margin-bottom: 2rem;
    }
    .hero img {
      max-width: 100%;
      max-height: 420px;
      border-radius: 6px;
      border: 1px solid #d9d2c5;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
      gap: 2rem;
    }
    article {
      background: #fffdf9;
      border: 1px solid #e2dbd0;
      border-radius: 8px;
      padding: 1.75rem;
    }
    .lang {
      font-family: system-ui, sans-serif;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #7c6f5b;
      margin-bottom: 0.5rem;
    }
    h1 { margin: 0 0 0.5rem; font-size: 1.75rem; line-height: 1.25; }
    .desc { color: #5b5349; font-style: italic; margin-bottom: 1.25rem; }
    .meta {
      font-family: system-ui, sans-serif;
      font-size: 0.8rem;
      color: #6b6257;
      margin-bottom: 1rem;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="banner">
      <span><strong>Vista previa local</strong> — translationKey: <code>${escapeHtml(es.frontmatter.translationKey || '')}</code></span>
      <span>${autoReload ? 'Modo vigilancia activo (recarga cada 3s)' : 'Regenerada desde disco'}</span>
    </div>
    ${
      hasImage
        ? `<div class="hero"><img src="${escapeHtml(imageRel)}?t=${Date.now()}" alt="${escapeHtml(es.frontmatter.heroImageAlt || '')}" /></div>`
        : ''
    }
    <div class="grid">
      <article>
        <div class="lang">Català (ca)</div>
        <h1>${escapeHtml(ca.frontmatter.title)}</h1>
        <div class="meta">Fecha: ${escapeHtml(String(ca.frontmatter.pubDate || '').slice(0, 10))}</div>
        <p class="desc">${escapeHtml(ca.frontmatter.description)}</p>
        <div>${caHtml}</div>
      </article>
      <article>
        <div class="lang">Castellano (es)</div>
        <h1>${escapeHtml(es.frontmatter.title)}</h1>
        <div class="meta">Fecha: ${escapeHtml(String(es.frontmatter.pubDate || '').slice(0, 10))}</div>
        <p class="desc">${escapeHtml(es.frontmatter.description)}</p>
        <div>${esHtml}</div>
      </article>
    </div>
  </div>
</body>
</html>`;

  await fsp.writeFile(previewHtmlPath, html, 'utf8');
  return previewHtmlPath;
}

/**
 * Abre un archivo o URL con `xdg-open` en Linux.
 */
export function openWithXdg(targetPath) {
  return new Promise((resolve, reject) => {
    const child = spawn('xdg-open', [targetPath], {
      detached: true,
      stdio: 'ignore',
    });
    child.once('error', reject);
    child.once('spawn', () => {
      child.unref();
      resolve();
    });
  });
}
