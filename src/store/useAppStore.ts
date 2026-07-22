import { create } from 'zustand';
import type { ModelInfo, ServerStatus, DockerStatus } from '@shared/types';
import * as api from '@/services/api';

interface AppState {
  dockerStatus: DockerStatus;
  serverStatus: ServerStatus;
  models: ModelInfo[];
  selectedModelId: string | null;
  loading: boolean;
  error: string | null;

  loadInitialData: () => Promise<void>;
  refreshModels: () => Promise<void>;
  selectModel: (id: string) => void;
  startServer: () => Promise<void>;
  stopServer: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  dockerStatus: 'disconnected',
  serverStatus: 'stopped',
  models: [],
  selectedModelId: null,
  loading: false,
  error: null,

  loadInitialData: async () => {
    set({ loading: true, error: null });
    try {
      const [docker, server, models] = await Promise.all([
        api.fetchDockerStatus(),
        api.fetchServerStatus(),
        api.fetchModels(),
      ]);
      set({
        dockerStatus: docker.status,
        serverStatus: server.running ? 'running' : 'stopped',
        models,
        selectedModelId: models[0]?.id ?? null,
      });
    } catch (err: any) {
      set({ error: err.message || 'Failed to load data' });
    } finally {
      set({ loading: false });
    }
  },

  refreshModels: async () => {
    try {
      const models = await api.fetchModels();
      set({ models });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  selectModel: (id) => set({ selectedModelId: id }),

  startServer: async () => {
    const { selectedModelId } = get();
    if (!selectedModelId) return;
    set({ loading: true, error: null });
    try {
      const result = await api.startServer(selectedModelId);
      if (result.success) {
        set({ serverStatus: 'running' });
      } else {
        set({ error: result.message || 'Failed to start server' });
      }
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  stopServer: async () => {
    set({ loading: true, error: null });
    try {
      await api.stopServer();
      set({ serverStatus: 'stopped' });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },
}));
