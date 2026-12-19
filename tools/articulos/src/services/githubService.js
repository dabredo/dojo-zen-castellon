import { Octokit } from '@octokit/rest';
import { parseMarkdownPost } from '../schema/blogSchema.js';

function createOctokit(token) {
  return new Octokit({ auth: token });
}

/**
 * Comprueba cuáles de las rutas indicadas ya existen en la rama del repositorio.
 */
export async function checkExistingRepoPaths({ token, owner, repo, branch, paths }) {
  const octokit = createOctokit(token);
  const existing = [];

  for (const filePath of paths) {
    try {
      await octokit.repos.getContent({
        owner,
        repo,
        path: filePath,
        ref: branch,
      });
      existing.push(filePath);
    } catch (error) {
      if (error.status !== 404) {
        throw error;
      }
    }
  }

  return existing;
}

/**
 * Descarga un archivo de texto (UTF-8) desde GitHub. Devuelve null si no existe.
 */
async function getRepoFileBuffer({ octokit, owner, repo, branch, filePath }) {
  try {
    const { data } = await octokit.repos.getContent({
      owner,
      repo,
      path: filePath,
      ref: branch,
    });
    if (Array.isArray(data) || data.type !== 'file') return null;
    if (data.content) {
      return Buffer.from(data.content, 'base64');
    }
    // Fallback por si el archivo es grande y GitHub no devuelve content inline
    const blob = await octokit.git.getBlob({
      owner,
      repo,
      file_sha: data.sha,
    });
    return Buffer.from(blob.data.content, 'base64');
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

/**
 * Lista los archivos `.md` de un directorio del repo (`src/content/blog/ca` o `es`).
 */
async function listMarkdownSlugs({ octokit, owner, repo, branch, dirPath }) {
  const { data } = await octokit.repos.getContent({
    owner,
    repo,
    path: dirPath,
    ref: branch,
  });
  if (!Array.isArray(data)) return [];
  return data
    .filter((item) => item.type === 'file' && item.name.endsWith('.md'))
    .map((item) => item.name.replace(/\.md$/, ''));
}

/**
 * Devuelve la lista de slugs publicados en castellano (`src/content/blog/es`).
 */
export async function fetchPublishedSlugs({ token, owner, repo, branch }) {
  const octokit = createOctokit(token);
  try {
    return await listMarkdownSlugs({
      octokit,
      owner,
      repo,
      branch,
      dirPath: 'src/content/blog/es',
    });
  } catch (error) {
    if (error.status === 404) return [];
    throw error;
  }
}

/**
 * Busca y descarga un artículo publicado (pareja ca + es + imagen) a partir de un slug
 * (en ca o en es) o de su `translationKey`.
 */
export async function fetchPublishedPostPair({ token, owner, repo, branch, slugOrKey }) {
  const octokit = createOctokit(token);
  const cleanTarget = slugOrKey.replace(/\.md$/, '').trim();

  const [caSlugs, esSlugs] = await Promise.all([
    listMarkdownSlugs({ octokit, owner, repo, branch, dirPath: 'src/content/blog/ca' }),
    listMarkdownSlugs({ octokit, owner, repo, branch, dirPath: 'src/content/blog/es' }),
  ]);

  let caSlug = caSlugs.includes(cleanTarget) ? cleanTarget : null;
  let esSlug = esSlugs.includes(cleanTarget) ? cleanTarget : null;
  let caRaw = caSlug
    ? (
        await getRepoFileBuffer({
          octokit,
          owner,
          repo,
          branch,
          filePath: `src/content/blog/ca/${caSlug}.md`,
        })
      )?.toString('utf8')
    : null;
  let esRaw = esSlug
    ? (
        await getRepoFileBuffer({
          octokit,
          owner,
          repo,
          branch,
          filePath: `src/content/blog/es/${esSlug}.md`,
        })
      )?.toString('utf8')
    : null;

  // Buscar la pareja por translationKey si solo encontramos un idioma o ninguno por nombre directo
  const findByTranslationKey = async (lang, slugsToScan, targetKey) => {
    for (const candidate of slugsToScan) {
      const buf = await getRepoFileBuffer({
        octokit,
        owner,
        repo,
        branch,
        filePath: `src/content/blog/${lang}/${candidate}.md`,
      });
      if (!buf) continue;
      const text = buf.toString('utf8');
      const { frontmatter } = parseMarkdownPost(text);
      const key = frontmatter.translationKey || candidate;
      if (key === targetKey) {
        return { slug: candidate, raw: text };
      }
    }
    return null;
  };

  if (caRaw && !esRaw) {
    const key = parseMarkdownPost(caRaw).frontmatter.translationKey || caSlug;
    const match = await findByTranslationKey('es', esSlugs, key);
    if (match) {
      esSlug = match.slug;
      esRaw = match.raw;
    }
  } else if (esRaw && !caRaw) {
    const key = parseMarkdownPost(esRaw).frontmatter.translationKey || esSlug;
    const match = await findByTranslationKey('ca', caSlugs, key);
    if (match) {
      caSlug = match.slug;
      caRaw = match.raw;
    }
  } else if (!caRaw && !esRaw) {
    const [caMatch, esMatch] = await Promise.all([
      findByTranslationKey('ca', caSlugs, cleanTarget),
      findByTranslationKey('es', esSlugs, cleanTarget),
    ]);
    if (caMatch) {
      caSlug = caMatch.slug;
      caRaw = caMatch.raw;
    }
    if (esMatch) {
      esSlug = esMatch.slug;
      esRaw = esMatch.raw;
    }
  }

  if (!caRaw && !esRaw) {
    throw new Error(`No se encontró ningún artículo publicado con slug o translationKey "${cleanTarget}".`);
  }

  // Descargar imagen si existe heroImage en alguno de los dos frontmatters
  const sampleFm = parseMarkdownPost(esRaw || caRaw).frontmatter;
  const heroImage = sampleFm.heroImage;
  let imageBuffer = null;
  if (heroImage && heroImage.startsWith('/images/blog/')) {
    const repoImagePath = `public${heroImage}`;
    imageBuffer = await getRepoFileBuffer({
      octokit,
      owner,
      repo,
      branch,
      filePath: repoImagePath,
    });
  }

  return {
    translationKey: sampleFm.translationKey || esSlug || caSlug,
    caSlug,
    esSlug,
    caRaw,
    esRaw,
    heroImage,
    imageBuffer,
  };
}

/**
 * Publica varios archivos en un único commit atómico usando Git Data API.
 * Cada archivo tiene `{ path: string, content: Buffer | string }`.
 */
export async function publishAtomicCommit({ token, owner, repo, branch, message, files }) {
  const octokit = createOctokit(token);

  const { data: refData } = await octokit.git.getRef({
    owner,
    repo,
    ref: `heads/${branch}`,
  });
  const latestCommitSha = refData.object.sha;

  const { data: commitData } = await octokit.git.getCommit({
    owner,
    repo,
    commit_sha: latestCommitSha,
  });
  const baseTreeSha = commitData.tree.sha;

  const treeEntries = [];
  for (const file of files) {
    const isBuffer = Buffer.isBuffer(file.content);
    const { data: blobData } = await octokit.git.createBlob({
      owner,
      repo,
      content: isBuffer ? file.content.toString('base64') : Buffer.from(file.content, 'utf8').toString('base64'),
      encoding: 'base64',
    });

    treeEntries.push({
      path: file.path,
      mode: '100644',
      type: 'blob',
      sha: blobData.sha,
    });
  }

  const { data: newTree } = await octokit.git.createTree({
    owner,
    repo,
    base_tree: baseTreeSha,
    tree: treeEntries,
  });

  const { data: newCommit } = await octokit.git.createCommit({
    owner,
    repo,
    message,
    tree: newTree.sha,
    parents: [latestCommitSha],
  });

  await octokit.git.updateRef({
    owner,
    repo,
    ref: `heads/${branch}`,
    sha: newCommit.sha,
  });

  return {
    commitSha: newCommit.sha,
    commitUrl: newCommit.html_url,
  };
}
