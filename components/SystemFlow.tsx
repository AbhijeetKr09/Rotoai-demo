import type { ReactNode } from "react";

export type FlowIcon = "machine" | "sensor" | "daq" | "software" | "insight" | "pc" | "cloud";

export type FlowStep = { title: string; detail: string; icon: FlowIcon; ours?: boolean };
export type FlowZone = { label: string; copy: ReactNode; span: number; ours?: boolean };

const paths: Record<FlowIcon, ReactNode> = {
  machine: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
    </>
  ),
  sensor: <path d="M2 12h3l2.2-5 3.3 10 3-8 2 5 1.5-2H22" />,
  daq: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="10" y="10" width="4" height="4" rx=".5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  software: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M6.5 12l3-3 2 2 4-4 2 2" />
    </>
  ),
  insight: (
    <>
      <path d="M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  pc: (
    <>
      <rect x="4" y="5" width="16" height="10" rx="1.5" />
      <path d="M2 19h20" />
    </>
  ),
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z" />,
};

function Icon({ name }: { name: FlowIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

/**
 * Signal-path diagram on a dark panel. Horizontal from lg up, vertical below.
 * Steps marked `ours` are lit in magenta; zones group steps underneath.
 */
export function SystemFlow({ steps, zones, caption }: { steps: FlowStep[]; zones?: FlowZone[]; caption?: string }) {
  const n = steps.length;
  const edge = 50 / n; // centre of the first and last column, in %
  return (
    <figure className="relative isolate overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-14">
      <div aria-hidden className="flow-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-magenta-600/25 blur-3xl" />

      {caption && (
        <figcaption className="mb-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {caption}
        </figcaption>
      )}

      <ol className="relative flex flex-col gap-8 lg:grid lg:gap-4" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {/* horizontal track (lg+) */}
        <li aria-hidden className="pointer-events-none absolute top-8 hidden h-px lg:block" style={{ left: `${edge}%`, right: `${edge}%` }}>
          <span className="flow-track-x absolute inset-0" />
          <span className="flow-pulse-x" />
          <span className="flow-pulse-x [animation-delay:1.8s]" />
        </li>
        {/* vertical track (below lg) */}
        <li aria-hidden className="pointer-events-none absolute bottom-8 left-8 top-8 w-px lg:hidden">
          <span className="flow-track-y absolute inset-0" />
          <span className="flow-pulse-y" />
        </li>

        {steps.map((s, i) => (
          <li key={s.title} className="relative grid grid-cols-[4rem_minmax(0,1fr)] items-start gap-5 lg:flex lg:flex-col lg:items-center lg:gap-0 lg:text-center">
            <span
              className={`relative z-10 grid h-16 w-16 place-items-center rounded-2xl ring-8 ring-navy-950 transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${
                s.ours
                  ? "bg-linear-to-br from-magenta-400 to-magenta-700 text-white shadow-[0_0_44px_-6px_rgba(211,53,114,0.75)]"
                  : "border border-white/12 bg-navy-900 text-white/80"
              }`}
            >
              <Icon name={s.icon} />
            </span>
            <div className="pt-1 lg:mt-6 lg:pt-0">
              <p className={`font-mono text-[11px] tracking-wider ${s.ours ? "text-magenta-300" : "text-white/40"}`}>
                {String(i + 1).padStart(2, "0")}
                {s.ours && <span className="ml-2 rounded-full border border-magenta-300/40 px-1.5 py-px text-[10px] uppercase">RotoAI</span>}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold leading-snug">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60 lg:mx-auto lg:max-w-[15rem]">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      {zones && (
        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 lg:grid lg:gap-4 lg:border-0 lg:pt-0" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {zones.map((z) => (
            <div key={z.label} className="col-span-full lg:col-[span_var(--span)]" style={{ "--span": z.span } as React.CSSProperties}>
              <div aria-hidden className={`hidden h-3 rounded-t-lg border-x border-t lg:block ${z.ours ? "border-magenta-400/70" : "border-white/20"}`} />
              <div className={`border-l-2 pl-4 lg:border-l-0 lg:px-2 lg:pt-4 lg:text-center ${z.ours ? "border-magenta-400" : "border-white/20"}`}>
                <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${z.ours ? "text-magenta-300" : "text-white/50"}`}>{z.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{z.copy}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}
