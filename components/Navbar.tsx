"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import Button from "./Button";
import { nav } from "@/lib/site";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-navy-800 transition hover:text-magenta-700 focus-visible:outline-2 focus-visible:outline-magenta-600";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-white">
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
                  className={`${linkClass} flex items-center gap-1 ${
                    item.label === "Services" || item.label === "Products"
                      ? "font-semibold text-navy-900"
                      : ""
                  }`}
                >
                  {item.label}
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-xl border border-navy-900/10 bg-white p-2 shadow-card">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-md px-3 py-2 text-sm text-navy-800 hover:bg-mist-100 hover:text-magenta-700">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden xl:block">
          <Button href="/contact" className="px-5 py-2.5">
            Request an Enquiry
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-navy-900/15 xl:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path d={open ? "M4 4L16 16M16 4L4 16" : "M3 6H17M3 14H17"} stroke="#13233d" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-navy-900/10 bg-white xl:hidden">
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
            <Button href="/contact" className="mt-4 w-full">
              Request an Enquiry
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
