import Link from "next/link";

const variants = {
  primary: "bg-magenta-600 text-white hover:bg-magenta-700",
  light: "bg-white text-navy-900 hover:bg-skyblue-100",
  outline: "border border-navy-900/40 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-[color,background-color,border-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-500 motion-safe:active:translate-y-px ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
