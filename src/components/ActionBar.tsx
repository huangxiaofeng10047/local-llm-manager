import { Rocket, Square, Save } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export default function ActionBar() {
  const serverStatus = useAppStore((s) => s.serverStatus);
  const selectedModelId = useAppStore((s) => s.selectedModelId);
  const loading = useAppStore((s) => s.loading);
  const startServer = useAppStore((s) => s.startServer);
  const stopServer = useAppStore((s) => s.stopServer);

  const isStopped = serverStatus === "stopped";

  const handleSave = () => {
    console.log("Config saved", { selectedModelId });
  };

  return (
    <div className="flex items-center gap-3 pt-2">
      <button
        onClick={() => startServer()}
        disabled={!isStopped || !selectedModelId || loading}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-midnight-900 bg-accent-grad shadow-neon hover:shadow-neon-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <Rocket size={14} />
        Start
      </button>

      <button
        onClick={() => stopServer()}
        disabled={isStopped || loading}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-white/8 border border-white/10 hover:bg-white/15 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Square size={12} />
        Stop
      </button>

      <div className="flex-1" />

      <button
        onClick={handleSave}
        className="flex items-center gap-1.5 text-sm text-white/50 hover:text-neon-cyan transition-colors"
      >
        <Save size={14} />
        Save Config
      </button>
    </div>
  );
}
