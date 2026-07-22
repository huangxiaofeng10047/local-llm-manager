export interface ModelInfo {
  id: string;
  filename: string;
  path: string;
  sizeGB: number;
  lastModified: string;
  hasConfig: boolean;
}

export interface FixedParam {
  command: string;
  description: string;
}

export type ServerStatus = 'stopped' | 'running';
export type DockerStatus = 'ok' | 'disconnected';

export interface AppConfig {
  selectedModelId: string | null;
}
