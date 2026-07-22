import type { ModelInfo } from "@shared/types";
import { formatSize, formatDate } from "@/utils/formatters";
import { useAppStore } from "@/store/useAppStore";

interface Props {
  model: ModelInfo;
}

export default function ModelItem({ model }: Props) {
  const selectedModelId = useAppStore((s) => s.selectedModelId);
  const selectModel = useAppStore((s) => s.selectModel);

  const isSelected = selectedModelId === model.id;

  return (
    <label
      className={`flex items-center gap-4 px-4 py-3.5 cursor-pointer transition-all ${
        isSelected
          ? "bg-neon-cyan/8 border border-neon-cyan/40 shadow-neon"
          : "hover:bg-white/3 border border-transparent"
      }`}
    >
      <div
        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
          isSelected
            ? "border-neon-cyan bg-neon-cyan shadow-neon"
            : "border-white/30 bg-transparent"
        }`}
      >
        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-midnight-900" />}
        <input
          type="radio"
          name="model"
          value={model.id}
          checked={isSelected}
          onChange={() => selectModel(model.id)}
          className="sr-only"
        />
      </div>

      <span className="flex-1 text-sm font-medium text-white/90 truncate">
        {model.filename}
      </span>

      <div className="flex items-center gap-2">
        <span className="text-[10px] px-2 py-0.5 rounded font-bold tracking-wider uppercase bg-neon-magenta/20 text-neon-pink border border-neon-magenta/30">
          GGUF
        </span>
        {model.hasConfig && (
          <span className="text-[10px] px-2 py-0.5 rounded font-bold tracking-wider uppercase bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30">
            CFG
          </span>
        )}
      </div>

      <span className="w-20 text-right text-sm text-white/50 font-mono tabular-nums">
        {formatSize(model.sizeGB)}
      </span>

      <span className="w-36 text-right text-xs text-white/35 tabular-nums font-mono">
        {formatDate(model.lastModified)}
      </span>
    </label>
  );
}
