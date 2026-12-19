import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { expandHome } from '../config/env.js';

export const DEFAULT_MAX_WIDTH = 1024;
export const DEFAULT_MAX_HEIGHT = 768;
export const DEFAULT_WEBP_QUALITY = 82;
export const DEFAULT_MAX_BYTES = 300 * 1024; // 300 KB

/**
 * Limpia comillas simples/dobles o espacios al pegar o arrastrar una ruta en la terminal.
 */
export function cleanInputPath(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return '';
  let trimmed = rawPath.trim();
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    trimmed = trimmed.slice(1, -1);
  }
  return expandHome(trimmed.replace(/\\ /g, ' '));
}

/**
 * Valida que el archivo de entrada es una imagen real, la redimensiona (máx. 1024x768),
 * la convierte a WebP y comprueba que no supera el tamaño máximo permitido.
 */
export async function processHeroImage({
  inputPath,
  outputPath,
  maxWidth = DEFAULT_MAX_WIDTH,
  maxHeight = DEFAULT_MAX_HEIGHT,
  quality = DEFAULT_WEBP_QUALITY,
  maxBytes = DEFAULT_MAX_BYTES,
}) {
  const resolvedInput = path.resolve(cleanInputPath(inputPath));

  let stat;
  try {
    stat = await fs.stat(resolvedInput);
  } catch {
    throw new Error(`No se encuentra el archivo de imagen: ${resolvedInput}`);
  }
  if (!stat.isFile()) {
    throw new Error(`La ruta indicada no es un archivo válido: ${resolvedInput}`);
  }

  let metadata;
  try {
    metadata = await sharp(resolvedInput).metadata();
  } catch {
    throw new Error(`El archivo no parece ser una imagen válida: ${resolvedInput}`);
  }

  if (!metadata.width || !metadata.height) {
    throw new Error(`No se pudieron leer las dimensiones de la imagen: ${resolvedInput}`);
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true });

  let currentQuality = quality;
  let info;
  // Si supera maxBytes, reduce ligeramente calidad en 2 pasos antes de fallar
  for (let attempt = 0; attempt < 3; attempt++) {
    info = await sharp(resolvedInput)
      .rotate() // Respeta orientación EXIF
      .resize({
        width: maxWidth,
        height: maxHeight,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: currentQuality })
      .toFile(outputPath);

    if (info.size <= maxBytes) break;
    currentQuality -= 10;
  }

  if (info.size > maxBytes) {
    throw new Error(
      `La imagen WebP resultante pesa ${(info.size / 1024).toFixed(1)} KB, que supera el límite de ${(maxBytes / 1024).toFixed(0)} KB.`
    );
  }

  return {
    outputPath,
    width: info.width,
    height: info.height,
    sizeBytes: info.size,
  };
}
