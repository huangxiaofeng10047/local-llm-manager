import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONFIG_PATH = path.resolve(__dirname, '../../config.json');

export interface AppConfigData {
  llamaBinDir: string;
  modelsDir: string;
  server: {
    host: string;
    port: number;
  };
  params: {
    jinja: boolean;
    noMmap: boolean;
    flashAttn: boolean;
  };
}

const DEFAULT_CONFIG: AppConfigData = {
  llamaBinDir: '/Users/erichhxf/Develop/ai/frameworks/llama.cpp/build/bin',
  modelsDir: '/Users/erichhxf/Develop/ai/frameworks/llama.cpp/models',
  server: {
    host: '0.0.0.0',
    port: 7641,
  },
  params: {
    jinja: true,
    noMmap: true,
    flashAttn: true,
  },
};

export function loadConfig(): AppConfigData {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
      return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    }
  } catch {
  }
  saveConfig(DEFAULT_CONFIG);
  return { ...DEFAULT_CONFIG };
}

export function saveConfig(config: AppConfigData): void {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf-8');
}

export function updateConfig(partial: Partial<AppConfigData>): AppConfigData {
  const current = loadConfig();
  const merged = { ...current, ...partial };
  saveConfig(merged);
  return merged;
}
