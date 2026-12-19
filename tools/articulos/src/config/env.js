import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '../..');

/**
 * Expande `~` inicial al directorio home del usuario.
 */
export function expandHome(targetPath) {
  if (!targetPath) return targetPath;
  if (targetPath === '~') return os.homedir();
  if (targetPath.startsWith('~/') || targetPath.startsWith('~\\')) {
    return path.join(os.homedir(), targetPath.slice(2));
  }
  return targetPath;
}

/**
 * Carga `.env` desde la raíz de `tools/articulos` (o cwd como respaldo)
 * y valida las variables requeridas según la operación.
 */
export function loadConfig({ requireGithub = true } = {}) {
  const envPath = fs.existsSync(path.join(PROJECT_ROOT, '.env'))
    ? path.join(PROJECT_ROOT, '.env')
    : path.resolve(process.cwd(), '.env');

  dotenv.config({ path: envPath, quiet: true });

  const config = {
    githubToken: process.env.GITHUB_TOKEN?.trim() || '',
    githubOwner: process.env.GITHUB_OWNER?.trim() || '',
    githubRepo: process.env.GITHUB_REPO?.trim() || '',
    githubBranch: process.env.GITHUB_BRANCH?.trim() || 'master',
    draftsDir: expandHome(process.env.DRAFTS_DIR?.trim() || '~/Articulos'),
  };

  const missing = [];
  if (requireGithub) {
    if (!config.githubToken) missing.push('GITHUB_TOKEN');
    if (!config.githubOwner) missing.push('GITHUB_OWNER');
    if (!config.githubRepo) missing.push('GITHUB_REPO');
  }

  if (missing.length > 0) {
    throw new Error(
      `Faltan variables obligatorias en .env (${envPath}): ${missing.join(', ')}.\n` +
        `Revisa el archivo .env.example y la guía en README.md.`
    );
  }

  return config;
}
