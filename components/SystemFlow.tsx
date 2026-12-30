import type { ReactNode } from "react";

export type FlowStep = { title: string; detail: string; ours?: boolean };
export type FlowZone = { label: string; copy: ReactNode; span: number; ours?: boolean };

/**
 * Signal-path diagram. Horizontal from lg up, vertical below. The line draws in
 * as the figure scrolls into view. Steps marked `ours` are RotoAI's own parts.
 */
export function SystemFlow({ steps, zones }: { steps: FlowStep[]; zones?: FlowZone[] }) {
  const cols = `repeat(${steps.length}, minmax(0, 1fr))`;
  return (
    <figure>
      <div className="relative" style={{ "--cols": cols } as React.CSSProperties}>
        <span aria-hidden className="draw-y absolute bottom-10 left-[7px] top-2 w-0.5 bg-navy-900 lg:hidden" />
        <span aria-hidden className="draw-x absolute left-0 right-0 top-[7px] hidden h-0.5 bg-navy-900 lg:block" />
        <ol className="grid gap-9 lg:gap-0 lg:[grid-template-columns:var(--cols)]">
          {steps.map((s) => (
            <li key={s.title} className="relative flex gap-5 lg:flex-col lg:pr-8">
              <span aria-hidden className={`relative mt-1.5 h-4 w-4 shrink-0 lg:mt-0 ${s.ours ? "bg-magenta-600" : "border-2 border-navy-900 bg-white"}`} />
              <div>
                <h3 className={`font-display text-lg font-semibold leading-snug ${s.ours ? "text-magenta-700" : "text-navy-900"}`}>{s.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-800/80">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {zones && (
        <div className="mt-12 grid gap-6 lg:gap-0 lg:[grid-template-columns:var(--cols)]" style={{ "--cols": cols } as React.CSSProperties}>
          {zones.map((z) => (
            <div key={z.label} className="lg:col-[span_var(--span)] lg:pr-8" style={{ "--span": z.span } as React.CSSProperties}>
              <div className={`border-t-2 pt-4 ${z.ours ? "border-magenta-600" : "border-navy-900/25"}`}>
                <p className="font-semibold text-navy-900">{z.label}</p>
                <p className="mt-1.5 max-w-md text-navy-800/80">{z.copy}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}
