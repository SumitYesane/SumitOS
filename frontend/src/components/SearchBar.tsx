interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="glass flex items-center gap-3 rounded-2xl border border-line/70 px-4 py-4 shadow-neon">
      <span className="text-lg text-glow">◦</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ask anything from your interview prep…"
        className="w-full border-none bg-transparent text-base text-ink outline-none placeholder:text-muted"
      />
    </label>
  );
}
