"use client";

import { useEffect, ViewTransition } from "react";
import { usePathname } from "next/navigation";

/**
 * Page fade, plus the observer behind every `data-reveal` container.
 * Containers are only hidden once the script in app/layout.tsx has set
 * `data-motion` on <html>, so the page reads normally without JavaScript.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  useEffect(() => {
    document.documentElement.dataset.motionReady = "";
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = "";
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [path]);

  return (
    <ViewTransition key={path} enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
