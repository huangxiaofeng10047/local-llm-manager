import { useAppStore } from "@/store/useAppStore";
import { HardDrive } from "lucide-react";
import ModelItem from "./ModelItem";

export default function ModelList() {
  const models = useAppStore((s) => s.models);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/60">
          Models
        </h2>
        <span className="text-xs text-white/40 font-mono">
          {models.length} model{models.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="border-t border-white/5" />

      <div className="glass-card overflow-hidden divide-y divide-white/3">
        {models.length === 0 && (
          <div className="px-4 py-12 text-center text-white/40 text-sm">
            <HardDrive size={32} className="mx-auto mb-3 opacity-30" />
            No GGUF models found
          </div>
        )}
        {models.map((model) => (
          <ModelItem key={model.id} model={model} />
        ))}
      </div>
    </section>
  );
}
