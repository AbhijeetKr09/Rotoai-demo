import Link from "next/link";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "outline" | "ghost" | "outlineDark";
  arrow?: boolean;
  className?: string;
};

const variants: Record<string, string> = {
  primary: "bg-magenta-600 text-white hover:bg-magenta-700",
  secondary: "bg-navy-800 text-white hover:bg-navy-900",
  light: "bg-white text-navy-900 hover:bg-mist-100",
  outline:
    "border border-white/40 text-white hover:bg-white/10",
  outlineDark: "border border-navy-900/30 text-navy-900 hover:bg-mist-100",
  ghost:
    "bg-white text-navy-900 border border-navy-900/15 hover:bg-mist-100",
};

export default function Button({
  href = "#",
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-500 ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <svg
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M4 10h12m0 0l-5-5m5 5l-5 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </Link>
  );
}
