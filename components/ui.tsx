import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import Button from "./Button";
import type { Photo } from "@/lib/placeholders";

/** Small corner tag so stock photos are never mistaken for RotoAI work. */
function StockTag({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute z-10 rounded-md bg-navy-950/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85 ${className}`}>
      Placeholder photo
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  copy,
  crumbs = [],
  children,
  photo,
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  photo?: Photo;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      {photo && (
        <>
          <Image src={photo.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />
          {!photo.real && <StockTag className="bottom-4 right-4" />}
        </>
      )}
      <Container className={photo ? "py-20 lg:py-28" : "py-16 lg:py-20"}>
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white/90">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {copy && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{copy}</p>}
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </Container>
    </section>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-magenta-300" : "text-magenta-700"}`}>
      <span aria-hidden className={`h-px w-8 ${dark ? "bg-magenta-300" : "bg-magenta-600"}`} />
      {children}
    </p>
  );
}

export function Section({
  title,
  eyebrow,
  intro,
  children,
  tone = "white",
  id,
  action,
}: {
  title?: string;
  eyebrow?: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "white" | "mist" | "navy";
  id?: string;
  action?: React.ReactNode;
}) {
  const bg = tone === "mist" ? "bg-mist-100" : tone === "navy" ? "bg-navy-950 text-white" : "bg-white";
  const dark = tone === "navy";
  return (
    <section id={id} className={`py-20 lg:py-28 ${bg}`}>
      <Container>
        {(title || eyebrow) && (
          <header className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
              {title && <h2 className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>}
              {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-navy-800/75"}`}>{intro}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

/** Image frame. With `photo`, shows the stock image with a placeholder tag; without, an "awaiting asset" slot. */
export function AssetSlot({
  label,
  hint,
  className = "",
  photo,
}: {
  label: string;
  hint: string;
  className?: string;
  photo?: Photo;
}) {
  if (photo) {
    return (
      <figure title={label} className={`relative min-h-64 overflow-hidden rounded-2xl bg-navy-100 ${className}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        {!photo.real && <StockTag className="left-3 top-3" />}
      </figure>
    );
  }
  return (
    <figure className={`flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-navy-900/30 bg-mist-50 p-6 text-center ${className}`}>
      <p className="font-mono text-xs uppercase tracking-wider text-magenta-700">Image coming soon</p>
      <p className="mt-2 text-sm font-semibold text-navy-900">{label}</p>
      <p className="mt-1 max-w-xs text-xs text-navy-800/65">{hint}</p>
    </figure>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none ${className}`} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M4 10h12m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Linked card with an image on top. */
export function MediaCard({
  href,
  photo,
  title,
  copy,
  kicker,
  cta = "Learn more",
  children,
  as: H = "h3",
  tall = false,
}: {
  href: string;
  photo: Photo;
  title: string;
  copy?: string;
  kicker?: string;
  cta?: string;
  children?: React.ReactNode;
  as?: "h2" | "h3";
  tall?: boolean;
}) {
  return (
    <Link href={href} className="group flex flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white transition-colors hover:border-navy-900/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-600">
      <div className={`relative overflow-hidden bg-navy-100 ${tall ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
        {!photo.real && <StockTag className="left-3 top-3" />}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {kicker && <p className="font-mono text-xs uppercase tracking-wider text-magenta-700">{kicker}</p>}
        <H className={`font-display text-xl font-bold tracking-tight text-navy-900 ${kicker ? "mt-2" : ""}`}>{title}</H>
        {copy && <p className="mt-3 text-navy-800/75">{copy}</p>}
        {children}
        <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-magenta-700">
          {cta} <Arrow />
        </span>
      </div>
    </Link>
  );
}

/** Image tiles with the label over a dark scrim. */
export function PhotoTiles({ items }: { items: { label: string; photo: Photo }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.label} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900">
          <Image src={i.photo.src} alt={i.photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
          {!i.photo.real && <StockTag className="right-3 top-3" />}
          <p className="absolute inset-x-0 bottom-0 p-5 font-display text-lg font-bold text-white">{i.label}</p>
        </li>
      ))}
    </ul>
  );
}

/** Supporter and partner logos. Falls back to the name when no logo file is set. */
export function LogoList({ items }: { items: { name: string; logo?: string; w?: number; h?: number }[] }) {
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-navy-900/10 bg-white sm:grid-cols-3 lg:grid-cols-4">
      {items.map((l) => (
        <li key={l.name} className="group -mb-px -mr-px flex min-h-36 flex-col items-center justify-center gap-3 border-b border-r border-navy-900/10 bg-white px-5 py-6 text-center">
          {l.logo ? (
            <Image
              src={l.logo}
              alt={l.name}
              width={l.w ?? 160}
              height={l.h ?? 80}
              className="h-14 w-auto max-w-[9rem] object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none sm:h-16"
            />
          ) : (
            <span className="font-display text-base font-bold text-navy-900">{l.name}</span>
          )}
          {l.logo && <span className="text-xs font-medium text-navy-800/60">{l.name}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white">
        <Image src={src} alt={alt} width={1600} height={870} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
      </div>
      {caption && <figcaption className="mt-2 text-xs text-navy-800/65">{caption}</figcaption>}
    </figure>
  );
}

export function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-navy-900">
      <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-magenta-50 text-magenta-700">
        <svg className="h-3 w-3" viewBox="0 0 20 20" fill="none">
          <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}

export function CTA({
  title,
  copy,
  label,
  href,
  photo,
}: {
  title: string;
  copy?: string;
  label: string;
  href: string;
  photo?: Photo;
}) {
  const img = photo ?? { src: "/placeholders/refinery.jpg", alt: "" };
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-navy-900 text-white">
          <Image src={img.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-900 via-navy-900/85 to-navy-900/15" />
          <div className="flex flex-col items-start justify-between gap-8 px-7 py-12 sm:px-12 lg:flex-row lg:items-center lg:py-16">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
              {copy && <p className="mt-4 text-white/75">{copy}</p>}
            </div>
            <Button href={href} variant="primary" arrow className="shrink-0 px-7 py-3.5">
              {label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Ordered steps on a connecting track. Horizontal from lg up, vertical below. */
export function Chain({ items, accent }: { items: string[]; accent?: number[] }) {
  return (
    <ol className="relative grid gap-5 lg:flex lg:gap-0">
      {items.map((it, i) => {
        const on = accent?.includes(i);
        const last = i === items.length - 1;
        return (
          <li key={it} className="relative flex items-center gap-4 lg:flex-1 lg:flex-col lg:gap-3 lg:text-center">
            {!last && (
              <span
                aria-hidden
                className={`absolute left-5 top-10 h-[calc(100%+1.25rem-2.5rem)] w-px lg:left-1/2 lg:top-5 lg:h-px lg:w-full ${
                  on && accent?.includes(i + 1) ? "bg-magenta-400" : "bg-navy-900/15"
                }`}
              />
            )}
            <span
              className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-xs font-medium ring-4 ${
                on
                  ? "bg-linear-to-br from-magenta-400 to-magenta-700 text-white shadow-[0_6px_20px_-6px_rgba(193,44,97,0.7)] ring-magenta-50"
                  : "border border-navy-900/15 bg-white text-navy-800/70 ring-white"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={`text-sm font-semibold lg:max-w-[10rem] ${on ? "text-magenta-800" : "text-navy-900"}`}>{it}</span>
          </li>
        );
      })}
    </ol>
  );
}
