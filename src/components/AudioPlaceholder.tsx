import { Volume2 } from 'lucide-react';

export function AudioPlaceholder({ label, dark = false }: { label: string; dark?: boolean }) {
  const border = dark ? 'border-[#7C8798]' : 'border-line';
  const text = dark ? 'text-[#9A9E98]' : 'text-mut';
  return (
    <button
      disabled
      className={`flex items-center gap-3 text-left w-full opacity-60 cursor-not-allowed`}
      title="音频待补充"
    >
      <span className={`w-9 h-9 shrink-0 border ${border} flex items-center justify-center`}>
        <Volume2 size={15} strokeWidth={1.5} className={text} />
      </span>
      <span className={`font-mono text-[11px] tracking-wider ${text}`}>[{label}]</span>
    </button>
  );
}
