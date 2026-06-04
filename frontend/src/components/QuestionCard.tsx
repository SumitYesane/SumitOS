import type { Question } from "../types";

interface QuestionCardProps {
  question: Question;
}

export function QuestionCard({ question }: QuestionCardProps) {
  const difficultyTone =
    question.difficulty === "hard"
      ? "text-rose-200 bg-rose-500/10 border-rose-400/20"
      : question.difficulty === "medium"
        ? "text-amber-100 bg-amber-400/10 border-amber-300/20"
        : "text-emerald-100 bg-emerald-400/10 border-emerald-300/20";

  return (
    <article className="glass grid-bg rounded-3xl border border-line/70 p-5 shadow-neon transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.28em] text-glowSoft/70">{question.category}</div>
          <h3 className="mt-2 text-xl font-semibold text-ink">{question.question}</h3>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.24em] ${difficultyTone}`}>
          {question.difficulty}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted">{question.short_answer}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {question.keywords.map((keyword) => (
          <span key={keyword} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-glowSoft">
            {keyword}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-line/80 bg-black/20 p-4">
        <div className="text-xs uppercase tracking-[0.26em] text-muted">2 Min Version</div>
        <p className="mt-2 text-sm leading-6 text-ink/90">{question.medium_answer}</p>
      </div>
    </article>
  );
}
