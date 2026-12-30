type From = "up" | "left" | "right" | "grow";

/** A container that travels into place the first time it scrolls into view. */
export default function Reveal({
  children,
  from = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  from?: From;
  /** Position in a staggered group; each step waits 90 ms longer. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "figure";
}) {
  return (
    <Tag data-reveal={from} className={className} style={{ "--d": `${delay * 90}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
