import { useAppStore } from "@/store/useAppStore";
import { Server, Cpu } from "lucide-react";

export default function DockerStatus() {
  const dockerStatus = useAppStore((s) => s.dockerStatus);
  const isOk = dockerStatus === "ok";

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent-grad flex items-center justify-center shadow-neon">
          <Cpu size={18} className="text-midnight-900" />
        </div>
        <h1 className="text-lg font-bold text-white tracking-tight">
          Local LLM Manager
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <nav className="hidden md:flex items-center gap-1 text-sm">
          <a className="px-3 py-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            Models
          </a>
          <a className="px-3 py-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            Settings
          </a>
          <a className="px-3 py-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            Logs
          </a>
          <a className="px-3 py-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
            Docs
          </a>
        </nav>

        <span
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide ${
            isOk
              ? "bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30 shadow-neon"
              : "bg-red-500/15 text-red-400 border border-red-500/30"
          }`}
        >
          <Server size={12} />
          Docker: {isOk ? "OK" : "Disconnected"}
        </span>
      </div>
    </div>
  );
}
