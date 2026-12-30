import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import Button from "./Button";
import Reveal from "./Reveal";
import { caseStudies } from "@/lib/content";
import { caseStudyArt, photos, type Photo } from "@/lib/media";
import { site } from "@/lib/site";

/** Page title on navy, with the photo in its own panel. `facts` adds a ruled row under both. */
export function PageHeader({
  meta,
  title,
  copy,
  crumbs = [],
  photo,
  contain = false,
  morph,
  facts,
}: {
  meta?: string;
  title: string;
  copy?: string;
  crumbs?: { label: string; href?: string }[];
  photo?: Photo;
  /** Show the whole image, for screenshots. */
  contain?: boolean;
  /** Shared name with a card image, so the picture carries across. */
  morph?: string;
  facts?: [string, string][];
}) {
  const panel = photo && (
    <div className={`relative overflow-hidden rounded-3xl bg-navy-800 ${contain ? "aspect-[1920/1019]" : "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[24rem]"}`}>
      <Image src={photo.src} alt="" fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
    </div>
  );
  return (
    <section className="bg-navy-950 text-white">
      <Container className="pb-12 pt-8 lg:pb-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/70">
          <Link href="/" className="underline-offset-4 hover:text-white hover:underline">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {c.href ? <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal from="left" className={photo ? "lg:col-span-6 lg:py-10" : "lg:col-span-9 lg:py-6"}>
            {meta && <p className="mb-4 font-medium text-magenta-300">{meta}</p>}
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">{title}</h1>
            {copy && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{copy}</p>}
          </Reveal>
          {panel && (morph ? (
            <div className="lg:col-span-6"><ViewTransition name={morph} share="morph" default="none">{panel}</ViewTransition></div>
          ) : (
            <Reveal from="right" className="lg:col-span-6 lg:self-stretch">{panel}</Reveal>
          ))}
        </div>
        {facts && (
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
            {facts.map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse justify-end bg-navy-900 p-5 sm:p-6">
                <dt className="mt-1 text-sm text-white/75">{k}</dt>
                <dd className="font-display text-xl font-semibold sm:text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}

/**
 * Page section. `split` keeps the heading in a left column that stays in view
 * while the content scrolls; otherwise heading and intro share one row.
 */
export function Section({
  title,
  intro,
  children,
  tone = "white",
  id,
  action,
  split = false,
}: {
  title?: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "white" | "mist" | "navy";
  id?: string;
  action?: React.ReactNode;
  split?: boolean;
}) {
  const dark = tone === "navy";
  const bg = dark ? "bg-navy-950 text-white" : tone === "mist" ? "bg-mist-100" : "bg-white";
  const h2 = title && (
    <h2 className={`text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>
  );
  const lead = intro && <p className={`text-lg leading-relaxed ${dark ? "text-white/75" : "text-navy-800/80"}`}>{intro}</p>;
  return (
    <section id={id} className={`py-16 lg:py-24 ${bg}`}>
      <Container>
        {split ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <header className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <Reveal from="left" className="space-y-5">
                {h2}
                {lead}
                {action}
              </Reveal>
            </header>
            <div className="min-w-0 lg:col-span-7 lg:col-start-6">{children}</div>
          </div>
        ) : (
          <>
            {title && (
              <header className="mb-10 grid gap-5 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-8">
                <Reveal from="left" className={lead || action ? "lg:col-span-6" : "lg:col-span-8"}>{h2}</Reveal>
                {(lead || action) && <Reveal from="right" className={action && !lead ? "lg:col-span-6 lg:justify-self-end" : "space-y-5 lg:col-span-6"}>{lead}{action}</Reveal>}
              </header>
            )}
            {children}
          </>
        )}
      </Container>
    </section>
  );
}

/** Image frame that fills whatever size the className gives it. */
export function MediaFrame({ photo, className = "" }: { photo: Photo; className?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-md bg-navy-100 ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
    </figure>
  );
}

const zoom = "object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]";

/** Text link cue: the rule under it draws in when the parent link is hovered or focused. */
export function LinkCue({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block pb-1 text-sm font-semibold text-magenta-700">
      {children}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-magenta-700/30" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-magenta-700 transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
    </span>
  );
}

/** Linked card: image on top, or beside the text when `wide`. */
export function MediaCard({
  href,
  photo,
  title,
  copy,
  kicker,
  cta = "Learn more",
  children,
  as: H = "h3",
  wide = false,
  flip = false,
  morph,
  delay = 0,
  from = "up",
}: {
  href: string;
  photo: Photo;
  title: string;
  copy?: string;
  kicker?: string;
  cta?: string;
  children?: React.ReactNode;
  as?: "h2" | "h3";
  /** Spans the full grid row, with the image beside the text. */
  wide?: boolean;
  /** With `wide`, puts the image on the right. */
  flip?: boolean;
  /** Shared name with an image on the target page, so the picture carries across. */
  morph?: string;
  /** Place in a staggered row. */
  delay?: number;
  from?: "up" | "left" | "right" | "grow";
}) {
  const image = (
    <div className={`relative overflow-hidden bg-navy-100 ${wide ? `aspect-[15/8] lg:col-span-7 lg:aspect-auto lg:min-h-[25rem] ${flip ? "lg:order-last" : ""}` : "aspect-[16/10]"}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={wide ? "(min-width: 1280px) 720px, 100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"} className={zoom} />
    </div>
  );
  return (
    <Reveal from={from} delay={delay} className={wide ? "col-span-full" : "h-full"}>
      <Link href={href} className={`lift group overflow-hidden rounded-2xl border border-navy-900/15 bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-600 ${wide ? "grid lg:grid-cols-12" : "flex h-full flex-col"}`}>
        {morph ? <ViewTransition name={morph} share="morph" default="none">{image}</ViewTransition> : image}
        <div className={`flex flex-col items-start ${wide ? "justify-center p-6 sm:p-10 lg:col-span-5" : "flex-1 p-6"}`}>
          {kicker && <p className="mb-2 text-sm text-navy-800/75">{kicker}</p>}
          <H className={`text-balance font-display font-semibold leading-tight tracking-tight text-navy-900 ${wide ? "text-2xl sm:text-3xl" : "text-xl"}`}>{title}</H>
          {copy && <p className="mt-3 leading-relaxed text-navy-800/80">{copy}</p>}
          {children}
          <span className={wide ? "pt-6" : "mt-auto pt-5"}><LinkCue>{cta}</LinkCue></span>
        </div>
      </Link>
    </Reveal>
  );
}

/** Text panel. `tone` sets the fill. */
export function Panel({ title, children, tone = "white", as: H = "h3", from = "up", delay = 0, className = "" }: { title: string; children: React.ReactNode; tone?: "white" | "navy" | "sky" | "magenta"; as?: "h2" | "h3"; from?: "up" | "left" | "right" | "grow"; delay?: number; className?: string }) {
  const fill = {
    white: "border border-navy-900/15 bg-white text-navy-900",
    navy: "bg-navy-900 text-white",
    sky: "bg-skyblue-100 text-navy-900",
    magenta: "bg-magenta-800 text-white",
  }[tone];
  return (
    <Reveal from={from} delay={delay} className={className}>
      <div className={`lift h-full rounded-2xl p-6 sm:p-7 ${fill}`}>
        <H className="font-display text-xl font-semibold leading-snug">{title}</H>
        <div className="mt-3 leading-relaxed opacity-90">{children}</div>
      </div>
    </Reveal>
  );
}

/** Case-study cards for the given slugs. */
export function ProjectCards({ slugs }: { slugs: string[] }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${slugs.length > 2 ? "lg:grid-cols-3" : ""}`}>
      {slugs.map((slug, i) => {
        const c = caseStudies.find((x) => x.slug === slug)!;
        return <MediaCard key={slug} delay={i} href={`/case-studies/${slug}`} photo={caseStudyArt[slug]} morph={`case-${slug}`} kicker={`${c.method}, ${c.sector.toLowerCase()}`} title={c.title} copy={c.focus} cta="Read case study" />;
      })}
    </div>
  );
}

/** Rows of plain links separated by rules. */
export function LinkRows({ items }: { items: { href: string; title: string; copy?: string; aside?: string }[] }) {
  return (
    <ul className="border-t border-navy-900/20">
      {items.map((x, i) => (
        <Reveal as="li" key={x.href} delay={i} className="border-b border-navy-900/20">
          <Link href={x.href} className="group relative grid gap-x-6 gap-y-1 py-5 pr-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-600 sm:grid-cols-[minmax(0,1fr)_auto]">
            <span className="font-display text-lg font-semibold leading-snug text-navy-900 transition-colors duration-150 group-hover:text-magenta-700">{x.title}</span>
            {x.aside && <span className="text-sm text-navy-800/70 sm:pt-1">{x.aside}</span>}
            {x.copy && <span className="text-navy-800/75 sm:col-span-2">{x.copy}</span>}
            <svg className="absolute right-1 top-6 h-4 w-4 text-magenta-700 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 10h12m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/** Supporter and partner logos. Falls back to the name when no logo file is set. */
export function LogoList({ items }: { items: { name: string; logo?: string; w?: number; h?: number }[] }) {
  return (
    <ul className="flex flex-wrap gap-4">
      {items.map((l, i) => (
        <Reveal as="li" from="right" delay={i} key={l.name} className="min-w-[9.5rem] flex-1">
          <div className="lift flex h-full min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-navy-900/15 bg-white p-5 text-center">
            {l.logo ? (
              <Image src={l.logo} alt="" width={l.w ?? 160} height={l.h ?? 80} className="h-16 w-auto max-w-[8.5rem] object-contain" />
            ) : null}
            <span className="text-sm font-medium text-navy-800/85">{l.name}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <svg className="mt-1.5 h-3.5 w-3.5 shrink-0 text-(--tick,var(--color-magenta-600))" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M2 8.5l4 4 8-9" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

export function CTA({ title, label, href, photo = photos.cta }: { title: string; label: string; href: string; photo?: Photo }) {
  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <Reveal from="grow">
          <div className="grid overflow-hidden rounded-3xl bg-navy-900 text-white lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7 lg:p-16">
              <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">{title}</h2>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href={href}>{label}</Button>
                <a href={site.contact.phoneHref} className="py-2 font-medium text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white">{site.contact.phone}</a>
              </div>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden lg:col-span-5 lg:aspect-auto">
              <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[70%_center]" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Ordered steps on one line. Horizontal from lg up, vertical below. RotoAI's own parts are filled. */
export function Chain({ items, accent = [] }: { items: string[]; accent?: number[] }) {
  return (
    <ol className="relative grid gap-6 lg:flex lg:gap-0">
      {items.map((it, i) => (
        <li key={it} className="relative flex gap-4 lg:flex-1 lg:flex-col lg:pr-6">
          {i < items.length - 1 && (
            <>
              <span aria-hidden className="draw-y absolute left-[5px] top-3 h-[calc(100%+1.5rem)] w-0.5 bg-navy-900/25 lg:hidden" />
              <span aria-hidden className="draw-x absolute left-0 top-[5px] hidden h-0.5 w-full bg-navy-900/25 lg:block" />
            </>
          )}
          <span aria-hidden className={`relative mt-1.5 h-3 w-3 shrink-0 lg:mt-0 ${accent.includes(i) ? "bg-magenta-600" : "border-2 border-navy-900 bg-white"}`} />
          <span className={`font-semibold ${accent.includes(i) ? "text-magenta-700" : "text-navy-900"}`}>{it}</span>
        </li>
      ))}
    </ol>
  );
}
