const categories = ["Projects", "Python", "FastAPI", "SQL", "React", "System Design", "HR"];

interface SidebarProps {
  activeCategory: string;
  onSelect: (category: string) => void;
}

export function Sidebar({ activeCategory, onSelect }: SidebarProps) {
  return (
    <aside className="glass flex w-full max-w-xs flex-col rounded-3xl border border-line/70 p-5 shadow-neon">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-[0.35em] text-glowSoft/70">Interview Copilot</div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">Command your prep</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Fast local search across curated answers, follow-ups, and high-signal prep topics.
        </p>
      </div>

      <div className="space-y-2">
        {categories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                active
                  ? "border-glow/40 bg-glow/10 text-ink shadow-[0_0_24px_rgba(125,255,179,0.12)]"
                  : "border-transparent bg-white/[0.02] text-muted hover:border-line hover:bg-white/[0.04] hover:text-ink"
              }`}
            >
              <span>{category}</span>
              <span className="text-xs uppercase tracking-[0.22em]">{active ? "Live" : "Prep"}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
