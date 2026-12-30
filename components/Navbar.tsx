"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Button from "./Button";
import { nav } from "@/lib/site";

const linkClass =
  "relative flex items-center gap-1 px-3 py-2 text-sm font-medium text-navy-900 transition-colors duration-150 hover:text-magenta-700 focus-visible:outline-2 focus-visible:outline-magenta-600";

/** Rule under the current section, drawn in on hover. */
function Rule({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`absolute inset-x-3 -bottom-[0.9rem] h-0.5 origin-left bg-magenta-600 transition-transform duration-200 ease-out motion-reduce:transition-none ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
  );
}

/** Close the open menu by giving up focus. */
const blur = () => (document.activeElement as HTMLElement | null)?.blur();

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const current = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        setOpen(false);
        blur();
      }}
      className="sticky top-0 z-50 border-b border-navy-900/15 bg-white"
    >
      <div className="wrapper flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="RotoAI home" className="shrink-0">
          <Logo priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  aria-current={current(item.href) ? "true" : undefined}
                  className={linkClass}
                >
                  {item.label}
                  <svg className="h-4 w-4 transition-transform duration-150 group-hover:rotate-180 group-focus-within:rotate-180 motion-reduce:transition-none" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <Rule on={current(item.href)} />
                </Link>
                <div className="invisible absolute left-0 top-full w-72 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-150 ease-out group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 motion-safe:-translate-y-1 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0">
                  <div className="rounded-md border border-navy-900/15 bg-white py-2 shadow-card">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={blur} aria-current={path === c.href ? "page" : undefined} className="block px-4 py-2.5 text-sm text-navy-900 transition-colors duration-100 hover:bg-mist-100 hover:text-magenta-700 aria-[current=page]:font-semibold aria-[current=page]:text-magenta-700">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div key={item.label} className="group relative">
                <Link href={item.href} aria-current={current(item.href) ? "page" : undefined} className={linkClass}>
                  {item.label}
                  <Rule on={current(item.href)} />
                </Link>
              </div>
            )
          )}
        </nav>

        <div className="hidden xl:block">
          <Button href="/contact" className="min-h-11! px-5 py-2.5">
            Request an Enquiry
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-navy-900/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-600 xl:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path d="M3 10H17" stroke="#13233d" strokeWidth="1.7" className={`origin-center transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "rotate-45" : "-translate-y-1"}`} />
            <path d="M3 10H17" stroke="#13233d" strokeWidth="1.7" className={`origin-center transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "-rotate-45" : "translate-y-1"}`} />
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="swap-in absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-y border-navy-900/15 bg-white xl:hidden">
          <div className="wrapper py-4">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-navy-900/5 py-2 last:border-0">
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 text-base font-semibold text-navy-900">
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mb-1 ml-3 border-l border-navy-900/10 pl-3">
                    {item.children.slice(1).map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block py-2 text-sm text-navy-800/80">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button href="/contact" className="mt-4 w-full" onClick={() => setOpen(false)}>
              Request an Enquiry
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
