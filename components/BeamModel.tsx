"use client";

import { useState } from "react";

/** RotoAI's finite-element result for 50 g on the end hook. See beamTwin in lib/content.ts. */
const AT_50G = { deflection: 12.11, stress: 37.7, moment: 0.145 };
const X0 = 60;
const LENGTH = 900; // 3 units per millimetre for the 300 mm ruler
const Y0 = 50;

/** End-loaded cantilever: share of the end deflection at fraction u of the length. */
const shape = (u: number) => (u * u * (3 - u)) / 2;

/** Load slider for the bench beam. The model is linear, so results scale with the weight. */
export default function BeamModel() {
  const [grams, setGrams] = useState(50);
  const k = grams / 50;
  const end = AT_50G.deflection * k;
  const pts = Array.from({ length: 31 }, (_, i) => [X0 + (i / 30) * LENGTH, Y0 + shape(i / 30) * end * 3]);
  const tip = pts[30][1];
  return (
    <figure className="grid gap-x-12 gap-y-8 rounded-2xl border border-navy-900/15 bg-white p-5 sm:p-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <svg viewBox="0 0 1000 200" className="h-auto w-full" role="img" aria-label={`Ruler bending ${end.toFixed(1)} millimetres at the free end under ${grams} grams`}>
          <rect x="20" y="15" width="40" height="70" className="fill-navy-900" />
          <line x1={X0} x2={X0 + LENGTH} y1={Y0} y2={Y0} className="stroke-navy-900/40" strokeWidth="2" strokeDasharray="8 8" />
          <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" className="stroke-magenta-600" strokeWidth="6" />
          {grams > 0 && (
            <g transform={`translate(${X0 + LENGTH} ${tip})`} className="fill-navy-900">
              <line y2="20" className="stroke-navy-900" strokeWidth="3" />
              <rect x={-(8 + k * 6)} y="20" width={16 + k * 12} height={12 + k * 10} />
            </g>
          )}
        </svg>
        <label htmlFor="load" className="mt-4 flex items-baseline justify-between gap-4 font-semibold text-navy-900">
          Weight on the hook <output htmlFor="load" className="font-mono font-medium">{grams} g</output>
        </label>
        <input id="load" type="range" min={0} max={100} step={5} value={grams} onChange={(e) => setGrams(+e.target.value)} className="range text-navy-900/50" />
      </div>
      <dl className="divide-y divide-navy-900/15 border-y border-navy-900/15 lg:col-span-4 lg:self-center">
        {[["End deflection", `${end.toFixed(1)} mm`], ["Highest stress", `${(AT_50G.stress * k).toFixed(1)} MPa`], ["Moment at the clamp", `${(AT_50G.moment * k).toFixed(3)} N·m`]].map(([t, v]) => (
          <div key={t} className="flex items-baseline justify-between gap-4 py-4">
            <dt className="text-navy-800/80">{t}</dt>
            <dd className="font-mono text-lg text-navy-900">{v}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="text-sm text-navy-800/75 lg:col-span-12">Drawn to scale. Values are model predictions, scaled in a straight line from our finite-element result at 50 g.</figcaption>
    </figure>
  );
}
