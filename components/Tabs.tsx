"use client";

import type { ReactNode } from "react";

export type TabItem<T extends string> = { id: T; label: string; copy?: ReactNode };

/**
 * Accessible tab list. Arrow keys, Home and End move between tabs.
 * `rows` stacks the tabs as ruled rows, with optional copy under each label.
 */
export function Tabs<T extends string>({
  label,
  items,
  value,
  onChange,
  name,
  rows = false,
  dark = false,
  preview = false,
}: {
  label: string;
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Prefix for ids. The matching panel is `${name}-panel`. */
  name: string;
  rows?: boolean;
  dark?: boolean;
  /** Also select on mouse hover. For panels that only show an image. */
  preview?: boolean;
}) {
  function onKeyDown(e: React.KeyboardEvent) {
    const i = items.findIndex((x) => x.id === value);
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = items[(next + items.length) % items.length].id;
    onChange(to);
    document.getElementById(`${name}-${to}`)?.focus();
  }

  const line = dark ? "border-white/20" : "border-navy-900/20";
  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={rows ? "vertical" : "horizontal"}
      onKeyDown={onKeyDown}
      className={rows ? `border-t ${line}` : `no-scrollbar flex overflow-x-auto border-b ${line}`}
    >
      {items.map((x) => {
        const on = x.id === value;
        const ink = on ? (dark ? "text-white" : "text-navy-900") : dark ? "text-white/65 hover:text-white" : "text-navy-800/75 hover:text-navy-900";
        return (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`${name}-${x.id}`}
            aria-selected={on}
            aria-controls={`${name}-panel`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(x.id)}
            onPointerEnter={preview ? (e) => e.pointerType === "mouse" && onChange(x.id) : undefined}
            className={`relative text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-magenta-500 ${ink} ${rows ? `block w-full border-b py-4 pl-5 pr-3 ${line}` : "min-h-12 shrink-0 px-4 text-sm font-semibold first:pl-4"}`}
          >
            <span
              aria-hidden
              className={`absolute transition-transform duration-200 ease-out motion-reduce:transition-none ${dark ? "bg-magenta-400" : "bg-magenta-600"} ${
                rows ? `bottom-0 left-0 top-0 w-1 ${on ? "scale-y-100" : "scale-y-0"}` : `inset-x-0 bottom-0 h-0.5 ${on ? "scale-x-100" : "scale-x-0"}`
              }`}
            />
            {rows ? <span className="block font-display text-lg font-semibold leading-snug sm:text-xl">{x.label}</span> : x.label}
            {x.copy && <span className={`mt-1 block leading-relaxed ${dark ? "text-white/70" : "text-navy-800/80"}`}>{x.copy}</span>}
          </button>
        );
      })}
    </div>
  );
}
