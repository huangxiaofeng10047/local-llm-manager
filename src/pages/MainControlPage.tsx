import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import DockerStatus from '@/components/DockerStatus';
import ServerStatus from '@/components/ServerStatus';
import ModelList from '@/components/ModelList';
import FixedParameters from '@/components/FixedParameters';
import ActionBar from '@/components/ActionBar';
import { AlertCircle } from 'lucide-react';

export default function MainControlPage() {
  const loadInitialData = useAppStore((s) => s.loadInitialData);
  const loading = useAppStore((s) => s.loading);
  const error = useAppStore((s) => s.error);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  return (
    <div className="min-h-screen bg-hero-grad relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-neon-magenta/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-neon-cyan/8 blur-3xl" />
      </div>

      <header className="relative z-10 px-6 py-4 border-b border-white/5">
        <DockerStatus />
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-6 space-y-6">
        {error && (
          <div className="glass-card px-4 py-3 flex items-center gap-2 text-sm text-red-400 border-red-500/30">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <ServerStatus />

        {loading ? (
          <div className="text-center py-12 text-white/40 text-sm animate-pulse">
            Loading models...
          </div>
        ) : (
          <>
            <ModelList />
            <FixedParameters />
            <ActionBar />
          </>
        )}
      </main>
    </div>
  );
}
