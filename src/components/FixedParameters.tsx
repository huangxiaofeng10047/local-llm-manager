import { Settings2 } from "lucide-react";
import ParameterRow from "./ParameterRow";

const FIXED_PARAMS = [
  {
    command: '--alias "qwen-3.6"',
    description: "Model alias name used for API identification. Clients reference the model by this name instead of the full filename.",
  },
  {
    command: "--host 0.0.0.0 --port 7641",
    description: "Server listens on all interfaces, port 7641. Fixed for Docker network integration.",
  },
  {
    command: "--jinja",
    description: "Enables Jinja2 templating for tool-use (function calling). Required for OpenCode and other tool-capable clients.",
  },
  {
    command: "-c 131072",
    description: "Context window size in tokens. 128K context allows processing very long conversations and documents.",
  },
  {
    command: "-n 32768",
    description: "Maximum number of tokens to generate per response. 32K tokens enables long-form output.",
  },
  {
    command: "-fitt 1536",
    description: "Fit token threshold. Controls how the model context is allocated during inference to optimize memory usage.",
  },
  {
    command: "-ctxcp 64",
    description: "Context chunk size for processing. Determines the number of tokens processed per chunk during inference.",
  },
  {
    command: "-np 1",
    description: "Number of parallel sequences (concurrent requests). Set to 1 for single-user dedicated inference.",
  },
  {
    command: "--no-mmap",
    description: "Disables memory-mapping of the model file. Prevents the model from occupying RAM in addition to VRAM (~28 GB for 32B models).",
  },
  {
    command: "--mlock",
    description: "Locks the model in RAM to prevent the OS from swapping it to disk. Ensures consistent inference latency.",
  },
  {
    command: "--no-warmup",
    description: "Skips the warmup phase for faster server startup. First inference may be slightly slower.",
  },
  {
    command: "-fa on",
    description: "Flash Attention accelerates inference and reduces VRAM usage. Enabled by default for supported models.",
  },
  {
    command: "-ctk q8_0",
    description: "KV cache type for keys, quantized to 8-bit. Reduces VRAM usage by ~50% compared to f16 with minimal quality loss.",
  },
  {
    command: "-ctv q8_0",
    description: "KV cache type for values, quantized to 8-bit. Reduces VRAM usage by ~50% compared to f16 with minimal quality loss.",
  },
  {
    command: "-ctkd q8_0",
    description: "KV cache type for draft model keys, quantized to 8-bit. Used by the speculative decoding draft model.",
  },
  {
    command: "-ctvd q8_0",
    description: "KV cache type for draft model values, quantized to 8-bit. Used by the speculative decoding draft model.",
  },
  {
    command: "--spec-type draft-mtp",
    description: "Speculative decoding using multi-token prediction (MTP) draft. Accelerates inference by predicting multiple tokens ahead.",
  },
  {
    command: "--spec-draft-n-max 2",
    description: "Maximum number of draft tokens generated per speculation step. Higher values increase potential speedup at the cost of accuracy.",
  },
  {
    command: "--chat-template-kwargs '{\"preserve_thinking\": true}'",
    description: "Preserves thinking/reasoning tokens in the model output. Enables chain-of-thought visibility for reasoning models.",
  },
  {
    command: "--temp 0.6",
    description: "Sampling temperature. Lower values produce more deterministic output; 0.6 balances creativity and coherence.",
  },
  {
    command: "--top-p 0.95",
    description: "Top-p (nucleus) sampling threshold. Considers tokens comprising the top 95% of probability mass.",
  },
  {
    command: "--top-k 20",
    description: "Top-k sampling limit. Restricts token selection to the 20 most likely tokens at each step.",
  },
  {
    command: "--min-p 0.0",
    description: "Minimum probability threshold. Tokens with probability below this ratio of the top token are filtered out. Disabled (0.0).",
  },
  {
    command: "--presence-penalty 0.0",
    description: "Presence penalty for repeated tokens. 0.0 means no penalty; higher values discourage token repetition.",
  },
  {
    command: "--repeat-penalty 1.0",
    description: "Repeat penalty multiplier. 1.0 means no penalty; values >1.0 discourage repeated sequences.",
  },
];

export default function FixedParameters() {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <Settings2 size={14} className="text-neon-cyan" />
        <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/60">
          Fixed Parameters
        </h2>
      </div>

      <div className="border-t border-white/5" />

      <p className="text-sm text-white/50 leading-relaxed">
        These parameters are set automatically on every start and are not configurable.
      </p>

      <div className="glass-card overflow-hidden divide-y divide-white/3">
        {FIXED_PARAMS.map((p) => (
          <ParameterRow key={p.command} command={p.command} description={p.description} />
        ))}
      </div>
    </section>
  );
}
