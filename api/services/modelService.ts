import fs from 'fs';
import path from 'path';
import type { ModelInfo } from '@shared/types';
import { loadConfig } from './configService.js';

export interface ScanOptions {
  modelsDir?: string;
}

const SKIP_PATTERNS = [
  /^mmproj/i,
  /^test-/i,
  /^ggml-vocab/i,
];

const SKIP_EXTENSIONS = [
  '.jinja',
  '.txt',
  '.md',
  '.json',
  '.lock',
  '.incomplete',
];

function formatSize(bytes: number): number {
  return Math.round((bytes / (1024 ** 3)) * 100) / 100;
}

function shouldInclude(filename: string): boolean {
  const lower = filename.toLowerCase();
  if (!lower.endsWith('.gguf')) return false;
  if (lower.endsWith('.gguf.inp') || lower.endsWith('.gguf.out')) return false;
  if (SKIP_PATTERNS.some((re) => re.test(lower))) return false;
  return true;
}

function walkDir(dir: string, depth: number, maxDepth: number, results: string[]): void {
  if (depth > maxDepth) return;

  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.') || entry.name === '.cache') continue;
      walkDir(fullPath, depth + 1, maxDepth, results);
    } else if (entry.isFile() && shouldInclude(entry.name)) {
      results.push(fullPath);
    }
  }
}

export function scanModels(options?: ScanOptions): ModelInfo[] {
  const config = loadConfig();
  const modelsDir = options?.modelsDir || config.modelsDir;

  if (!fs.existsSync(modelsDir)) {
    return [];
  }

  const allFiles: string[] = [];
  walkDir(modelsDir, 0, 3, allFiles);

  const models: ModelInfo[] = [];

  for (const fullPath of allFiles) {
    try {
      const stat = fs.statSync(fullPath);
      const filename = path.basename(fullPath);
      const id = filename.replace(/\.gguf$/i, '');
      const cfgPath = fullPath.replace(/\.gguf$/i, '.cfg.json');

      models.push({
        id,
        filename,
        path: fullPath,
        sizeGB: formatSize(stat.size),
        lastModified: stat.mtime.toISOString(),
        hasConfig: fs.existsSync(cfgPath),
      });
    } catch {
    }
  }

  models.sort((a, b) => {
    if (b.sizeGB !== a.sizeGB) return b.sizeGB - a.sizeGB;
    return b.lastModified.localeCompare(a.lastModified);
  });
  return models;
}
