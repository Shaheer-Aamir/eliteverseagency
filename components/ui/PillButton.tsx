import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "accent" | "ghost";
  onClick?: () => void;
};

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 transition-transform duration-300 group-hover:-rotate-45"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

// Round arrow button followed by a pill label, same pattern as the Protfix reference.
export default function PillButton({
  href,
  children,
  variant = "accent",
  onClick,
}: Props) {
  const pill =
    variant === "accent"
      ? "bg-accent text-black hover:bg-paper"
      : "border border-white/25 text-paper hover:border-accent hover:text-accent";

  return (
    <a
      href={href}
      onClick={onClick}
      className="group inline-flex items-center gap-1.5"
    >
      <span className="grid size-11 place-items-center rounded-full border border-white/25 text-paper transition-colors group-hover:border-accent group-hover:text-accent">
        <ArrowIcon />
      </span>
      <span
        className={`rounded-full px-6 py-3 text-sm font-bold transition-colors ${pill}`}
      >
        {children}
      </span>
    </a>
  );
}
