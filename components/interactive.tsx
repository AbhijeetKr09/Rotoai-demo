"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "./Button";
import { Tabs } from "./Tabs";
import { Chain, Check } from "./ui";
import { deployments, industries, twinSteps } from "@/lib/content";
import { industryPhotos, media, type Photo } from "@/lib/media";

/** Sector panels in a row. The chosen one opens and the others close up beside it. */
export function SectorExplorer() {
  const [sector, setSector] = useState(industries[0]);
  function onKeyDown(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const to = industries[(industries.indexOf(sector) + step + industries.length) % industries.length];
    setSector(to);
    document.getElementById(`sector-${to}`)?.focus();
  }
  return (
    <div role="tablist" aria-label="Sectors" onKeyDown={onKeyDown} className="flex h-[36rem] flex-col gap-2 lg:h-[30rem] lg:flex-row lg:gap-3">
      {industries.map((x) => {
        const on = x === sector;
        return (
          <button
            key={x}
            type="button"
            role="tab"
            id={`sector-${x}`}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => setSector(x)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setSector(x)}
            className="expand relative min-h-0 min-w-0 overflow-hidden rounded-2xl bg-navy-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-600"
          >
            {/* Fixed-width picture, so opening the panel uncovers it instead of stretching it. */}
            <span className="absolute inset-0 lg:left-1/2 lg:right-auto lg:w-[46rem] lg:-translate-x-1/2">
              <Image src={industryPhotos[x].src} alt="" fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" />
            </span>
            <span aria-hidden className={`absolute inset-0 bg-navy-950 transition-opacity duration-300 ${on ? "opacity-0" : "opacity-60"}`} />
            <span className={`absolute bottom-3 left-3 whitespace-nowrap rounded-md bg-navy-950 px-3 py-1.5 font-display text-base font-semibold text-white lg:bottom-5 lg:left-5 lg:px-4 lg:py-2 lg:text-lg ${on ? "" : "lg:origin-bottom-left lg:translate-x-10 lg:-rotate-90 lg:bg-transparent lg:px-0"}`}>{x}</span>
          </button>
        );
      })}
    </div>
  );
}

/** IoT vs non-IoT deployment. */
export function DeploymentTabs({ initial = "local" }: { initial?: "local" | "iot" }) {
  const [id, setId] = useState<"local" | "iot">(initial);
  const d = deployments.find((x) => x.id === id)!;
  return (
    <div>
      <Tabs name="deploy" label="Deployment option" items={deployments.map(({ id, label }) => ({ id, label }))} value={id} onChange={setId} />
      <div key={id} role="tabpanel" id="deploy-panel" aria-labelledby={`deploy-${id}`} className="swap-in pt-10">
        <h3 className="max-w-2xl font-display text-2xl font-semibold text-navy-900">{d.headline}</h3>
        <p className="mt-3 max-w-2xl text-navy-800/80">
          {id === "local"
            ? "Acquisition and analysis stay on the local PC inside the plant."
            : "Data leaves the plant through the connectivity layer to the cloud, and is read from a web dashboard."}
        </p>
        <div className="my-10"><Chain items={d.chain} accent={id === "local" ? [2, 4] : [2, 5]} /></div>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {d.points.map((p) => <Check key={p}>{p}</Check>)}
        </ul>
        <Button href={`/contact?type=${encodeURIComponent(d.enquiryValue)}&deployment=${id === "iot" ? "IoT" : "Non-IoT"}`} className="mt-10">Ask about this setup</Button>
      </div>
    </div>
  );
}

/** Six-step digital-twin workflow. */
export function TwinFlow() {
  const [title, setTitle] = useState(twinSteps[0].title);
  const n = twinSteps.findIndex((s) => s.title === title);
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Tabs rows name="twin" label="Digital twin workflow" items={twinSteps.map((s) => ({ id: s.title, label: s.title }))} value={title} onChange={setTitle} />
      </div>
      <div id="twin-panel" role="tabpanel" aria-labelledby={`twin-${title}`} className="flex flex-col justify-between rounded-3xl bg-navy-900 p-7 text-white sm:p-10 lg:col-span-7">
        <div key={title} className="swap-in">
          <p className="text-sm text-white/70">Step {n + 1} of {twinSteps.length}</p>
          <p className="mt-5 max-w-lg font-display text-2xl font-semibold leading-snug sm:text-3xl">{twinSteps[n].copy}</p>
        </div>
        <div aria-hidden className="mt-12 h-1 bg-white/20">
          <div className="h-full origin-left bg-magenta-400 transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${(n + 1) / twinSteps.length})` }} />
        </div>
      </div>
    </div>
  );
}

const SCREENS: { id: string; label: string; photo: Photo; copy: string }[] = [
  { id: "dashboard", label: "Dashboard", photo: media.visionDashboard, copy: "The machine, its sensors and their live values, with recent alerts alongside. Up to six views can be stored for each layout." },
  { id: "live", label: "Live Monitor", photo: media.visionLive, copy: "Eight channels streaming from the RotoAI DAQ. Set the rate, input range and filter, then save the run as a session." },
  { id: "analytics", label: "Analytics", photo: media.visionAnalytics, copy: "Envelope of an accelerometer channel over time. The same screen plots RMS, FFT and the other features." },
  { id: "engine", label: "Engine-room layout", photo: media.visionAnnotated, copy: "Current, vibration, temperature and oil level on one engine-room layout, with the main parts of the screen labelled." },
];

/** Real screens from RotoAI Vision, on a strip that slides to the chosen one. */
export function VisionScreens() {
  const [id, setId] = useState(SCREENS[0].id);
  const n = SCREENS.findIndex((x) => x.id === id);
  return (
    <div>
      <Tabs name="screen" label="RotoAI Vision screens" items={SCREENS.map(({ id, label }) => ({ id, label }))} value={id} onChange={setId} />
      <figure role="tabpanel" id="screen-panel" aria-labelledby={`screen-${id}`} className="mt-6">
        <div className="overflow-hidden rounded-2xl border border-navy-900/15 bg-white">
          <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${n * 100}%)` }}>
            {SCREENS.map((x) => (
              <Image key={x.id} src={x.photo.src} alt={x.photo.alt} aria-hidden={x.id !== id} width={1920} height={1018} sizes="(min-width: 1280px) 1216px, 100vw" className="aspect-[1920/1018] w-full shrink-0 object-cover object-top" />
            ))}
          </div>
        </div>
        <figcaption key={id} className="swap-in mt-4 max-w-2xl text-navy-800/85">{SCREENS[n].copy}</figcaption>
      </figure>
    </div>
  );
}
