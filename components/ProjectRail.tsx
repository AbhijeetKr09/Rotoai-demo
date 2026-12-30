"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import Container from "./Container";
import { LinkCue } from "./ui";
import { caseStudies } from "@/lib/content";
import { caseStudyArt } from "@/lib/media";

/**
 * Project cards on a row that travels sideways while the section is pinned.
 * Where that is not supported, or motion is reduced, the row scrolls by hand.
 */
export default function ProjectRail({ title, action }: { title: string; action: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);

  /** Keyboard focus on a card that is off to the side: scroll the page to where it is in view. */
  function onFocus(e: React.FocusEvent) {
    const s = section.current!;
    const pinned = s.offsetHeight > window.innerHeight * 1.5;
    if (!pinned || !e.target.matches(":focus-visible")) return;
    const i = Number((e.target.closest("[data-i]") as HTMLElement | null)?.dataset.i ?? 0);
    const travel = s.offsetHeight - window.innerHeight;
    // Next frame, so it lands after the browser's own scroll to the focused link.
    requestAnimationFrame(() => window.scrollTo({ top: s.offsetTop + (i / (caseStudies.length - 1)) * travel, behavior: "instant" }));
  }

  return (
    <section ref={section} className="side relative bg-navy-950 text-white">
      <div className="side-pin flex flex-col justify-center py-16 lg:py-8">
        <Container className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">{title}</h2>
          {action}
        </Container>
        <div className="side-view no-scrollbar mt-8 snap-x overflow-x-auto">
          <ul onFocus={onFocus} className="side-track flex w-max gap-5 px-6 lg:gap-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {caseStudies.map((c, i) => (
              <li key={c.slug} data-i={i} className="w-[82vw] max-w-[34rem] snap-center">
                <Link href={`/case-studies/${c.slug}`} className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-400">
                  <ViewTransition name={`case-${c.slug}`} share="morph" default="none">
                    <div className="relative aspect-[16/9] max-h-[38vh] w-full overflow-hidden bg-navy-100">
                      <Image src={caseStudyArt[c.slug].src} alt={caseStudyArt[c.slug].alt} fill sizes="(min-width: 640px) 544px, 82vw" className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]" />
                    </div>
                  </ViewTransition>
                  <div className="flex flex-1 flex-col items-start p-6">
                    <p className="text-sm text-navy-800/75">{c.method}, {c.sector.toLowerCase()}</p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-navy-800/80">{c.focus}</p>
                    <span className="mt-auto pt-4"><LinkCue>Read case study</LinkCue></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Container className="mt-8 hidden lg:block">
          <div aria-hidden className="h-1 overflow-hidden rounded-full bg-white/20"><div className="side-bar h-full bg-magenta-400" /></div>
        </Container>
      </div>
    </section>
  );
}
