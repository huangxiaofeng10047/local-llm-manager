import type { ModelInfo, ServerStatus, DockerStatus } from '@shared/types';

const API_BASE = '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data.data as T;
}

export async function fetchModels(): Promise<ModelInfo[]> {
  return request<ModelInfo[]>('/models');
}

export async function fetchDockerStatus(): Promise<{
  status: DockerStatus;
  llamaBinDir: string;
  modelsDir: string;
  buildInfo?: { version?: string };
}> {
  return request('/docker/status');
}

export async function fetchServerStatus(): Promise<{
  running: boolean;
  modelId?: string;
  modelPath?: string;
  pid?: number;
  host?: string;
  port?: number;
}> {
  return request('/server/status');
}

export async function startServer(modelId: string): Promise<{
  success: boolean;
  pid?: number;
  message?: string;
}> {
  return request('/server/start', {
    method: 'POST',
    body: JSON.stringify({ modelId }),
  });
}

export async function stopServer(): Promise<{ success: boolean; message?: string }> {
  return request('/server/stop', {
    method: 'POST',
  });
}

export async function fetchConfig(): Promise<any> {
  return request('/config');
}

export async function updateConfigApi(config: any): Promise<any> {
  return request('/config', {
    method: 'PUT',
    body: JSON.stringify(config),
  });
}

export type { ServerStatus };
