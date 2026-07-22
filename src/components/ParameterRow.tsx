interface Props {
  command: string;
  description: string;
}

export default function ParameterRow({ command, description }: Props) {
  return (
    <div className="grid grid-cols-[260px_1fr] gap-4 items-start py-3.5 px-4">
      <code className="font-mono text-sm text-neon-cyan bg-neon-cyan/8 border border-neon-cyan/20 px-3 py-1.5 rounded-lg break-all">
        {command}
      </code>
      <p className="text-sm text-white/60 leading-relaxed">{description}</p>
    </div>
  );
}
