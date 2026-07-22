import { useAppStore } from "@/store/useAppStore";
import { Activity } from "lucide-react";

export default function ServerStatus() {
  const serverStatus = useAppStore((s) => s.serverStatus);
  const isStopped = serverStatus === "stopped";

  return (
    <div
      className={`glass-card px-5 py-4 flex items-center gap-4 ${
        isStopped ? "" : "border-neon-cyan/40 shadow-neon"
      }`}
    >
      <div
        className={`w-3 h-3 rounded-full ${
          isStopped
            ? "bg-status-idle animate-pulse"
            : "bg-status-active shadow-neon animate-glow"
        }`}
      />
      <div className="flex items-center gap-2">
        <Activity size={16} className={isStopped ? "text-red-400" : "text-neon-cyan"} />
        <span
          className={`font-semibold text-sm ${
            isStopped ? "text-red-400" : "text-white"
          }`}
        >
          {isStopped ? "Stopped" : "Running"}
        </span>
      </div>
      {!isStopped && (
        <span className="ml-auto text-xs text-white/50 font-mono">
          :7641
        </span>
      )}
    </div>
  );
}
