"use client";

import { useState } from "react";
import Link from "next/link";
import { Chain, Check } from "./ui";
import { deployments, twinSteps } from "@/lib/content";

/** IoT vs non-IoT deployment, as an accessible tab set. */
export function DeploymentTabs({ initial = "local" }: { initial?: "local" | "iot" }) {
  const [id, setId] = useState<"local" | "iot">(initial);
  const d = deployments.find((x) => x.id === id)!;
  return (
    <div>
      <div role="tablist" aria-label="Deployment option" className="inline-flex rounded-xl border border-navy-900/15 bg-white p-1">
        {deployments.map((x) => (
          <button
            key={x.id}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={id === x.id}
            aria-controls={`panel-${x.id}`}
            onClick={() => setId(x.id)}
            className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${id === x.id ? "bg-navy-900 text-white" : "text-navy-800 hover:bg-mist-100"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${d.id}`} aria-labelledby={`tab-${d.id}`} className="mt-8 rounded-xl border border-navy-900/10 bg-white p-6 sm:p-8">
        <h3 className="max-w-2xl font-display text-xl font-bold text-navy-900 sm:text-2xl">{d.headline}</h3>
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-navy-800/60">Architecture</p>
        <div className="mt-3">
          <Chain items={d.chain} accent={d.id === "iot" ? [3, 4] : [3, 4]} />
        </div>
        <p className="mt-4 text-sm text-navy-800/70">
          {d.id === "local"
            ? "Acquisition and analysis stay on the local PC inside the plant."
            : "Data leaves the plant through the connectivity layer to the cloud, and is read from a web dashboard."}
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {d.points.map((p) => (
            <Check key={p}>{p}</Check>
          ))}
        </ul>
        <Link
          href={`/contact?type=${encodeURIComponent(d.enquiryValue)}&deployment=${d.id === "iot" ? "IoT" : "Non-IoT"}`}
          className="mt-8 inline-flex rounded-full bg-magenta-600 px-6 py-3 text-sm font-semibold text-white hover:bg-magenta-700"
        >
          Ask about this setup
        </Link>
      </div>
    </div>
  );
}

/** Six-step digital-twin workflow; click a step to read it. */
export function TwinFlow() {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <ol className="space-y-2">
        {twinSteps.map((s, n) => (
          <li key={s.title}>
            <button
              onClick={() => setI(n)}
              aria-current={i === n ? "step" : undefined}
              className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${i === n ? "border-magenta-600 bg-magenta-50 text-magenta-800" : "border-navy-900/15 bg-white text-navy-900 hover:bg-mist-100"}`}
            >
              <span className="font-mono text-xs">{String(n + 1).padStart(2, "0")}</span>
              {s.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="rounded-xl border border-navy-900/10 bg-white p-6 sm:p-8" aria-live="polite">
        <p className="font-mono text-xs text-magenta-700">Step {i + 1} of {twinSteps.length}</p>
        <h3 className="mt-2 font-display text-xl font-bold text-navy-900">{twinSteps[i].title}</h3>
        <p className="mt-3 text-navy-800/80">{twinSteps[i].copy}</p>
        <div className="mt-8 flex gap-3">
          <button onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className="rounded-full border border-navy-900/20 px-4 py-2 text-sm font-semibold text-navy-900 disabled:opacity-40">Previous</button>
          <button onClick={() => setI((v) => Math.min(twinSteps.length - 1, v + 1))} disabled={i === twinSteps.length - 1} className="rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  );
}

const SAMPLE = [
  { name: "Motor DE bearing", vib: 2.1, temp: 54, status: "Normal" },
  { name: "Motor NDE bearing", vib: 2.4, temp: 52, status: "Normal" },
  { name: "Pump DE bearing", vib: 5.8, temp: 63, status: "Warning" },
  { name: "Pump NDE bearing", vib: 3.0, temp: 58, status: "Normal" },
];

/** Interactive layout demo. All numbers are SAMPLE data and labelled as such. */
export function DemoDashboard() {
  const [sel, setSel] = useState(2);
  const s = SAMPLE[sel];
  const bars = [30, 34, 31, 38, 45, 52, 61, 68].map((b) => b + sel * 2);
  return (
    <div className="rounded-xl border border-navy-900/15 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-900/10 bg-mist-100 px-4 py-3">
        <p className="text-sm font-semibold text-navy-900">Interface layout demonstration</p>
        <p className="rounded-md border border-magenta-600 px-2 py-0.5 font-mono text-xs text-magenta-800">SAMPLE DATA. Not real operating data</p>
      </div>
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <ul className="divide-y divide-navy-900/10 border-b border-navy-900/10 lg:border-b-0 lg:border-r">
          {SAMPLE.map((m, n) => (
            <li key={m.name}>
              <button onClick={() => setSel(n)} aria-pressed={sel === n} className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm ${sel === n ? "bg-navy-50 font-semibold" : "hover:bg-mist-50"}`}>
                <span>{m.name}</span>
                <span className={`font-mono text-xs ${m.status === "Warning" ? "text-magenta-700" : "text-navy-800/60"}`}>{m.status}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-navy-800/60">{s.name}</p>
          <dl className="mt-3 grid grid-cols-3 gap-4">
            <div><dt className="text-xs text-navy-800/60">Vibration (mm/s RMS)</dt><dd className="font-mono text-xl text-navy-900">{s.vib.toFixed(1)}</dd></div>
            <div><dt className="text-xs text-navy-800/60">Temperature (°C)</dt><dd className="font-mono text-xl text-navy-900">{s.temp}</dd></div>
            <div><dt className="text-xs text-navy-800/60">Status</dt><dd className={`text-xl font-semibold ${s.status === "Warning" ? "text-magenta-700" : "text-navy-900"}`}>{s.status}</dd></div>
          </dl>
          <p className="mt-6 text-xs text-navy-800/60">Vibration trend (sample)</p>
          <div className="mt-2 flex h-24 items-end gap-2" role="img" aria-label="Sample vibration trend bars">
            {bars.map((b, n) => (
              <span key={n} style={{ height: `${Math.min(b, 100)}%` }} className={`flex-1 rounded-sm ${n === bars.length - 1 && s.status === "Warning" ? "bg-magenta-600" : "bg-navy-300"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
