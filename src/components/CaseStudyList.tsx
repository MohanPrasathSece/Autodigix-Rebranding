import type { CaseStudy } from "../data/caseStudies";

// Shows real client case studies from src/data/caseStudies.ts.
// Renders nothing when the list is empty.
export function CaseStudyList({ items }: { items: CaseStudy[] }) {
  if (items.length === 0) return null;
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {items.map((c) => (
        <article
          key={c.id}
          id={c.id}
          className="rounded-3xl border border-[var(--ink)]/10 bg-[var(--beige-light)] p-7 md:p-8"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)] mb-3">
            {c.industry} · {c.location}
            {c.period ? ` · ${c.period}` : ""}
          </div>
          <h3 className="font-display text-2xl md:text-3xl text-[var(--ink)] font-light mb-4">
            {c.client}
          </h3>
          <p className="text-[var(--ink-soft)] leading-relaxed mb-3">
            <strong className="text-[var(--ink)] font-medium">The challenge: </strong>
            {c.challenge}
          </p>
          <p className="text-[var(--ink-soft)] leading-relaxed mb-5">
            <strong className="text-[var(--ink)] font-medium">What we did: </strong>
            {c.work}
          </p>
          <ul className="space-y-2 mb-5">
            {c.results.map((r) => (
              <li key={r} className="flex gap-2.5 text-[var(--ink)]">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--gold)] shrink-0" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          {c.quote && (
            <blockquote className="border-l-2 border-[var(--gold)] pl-4 text-[var(--ink-soft)] italic">
              “{c.quote.text}”
              <footer className="not-italic mt-2 text-sm text-[var(--ink)]">
                {c.quote.name}, {c.quote.role}
              </footer>
            </blockquote>
          )}
        </article>
      ))}
    </div>
  );
}
