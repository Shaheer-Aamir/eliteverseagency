import { badgeText, site } from "@/data/content";

// Circular rotating text badge, like the seal in the Protfix hero.
export default function RotatingBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full animate-spin-slow"
      >
        <defs>
          <path
            id="badge-circle"
            d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
          />
        </defs>
        <text
          className="fill-paper font-body"
          fontSize="13"
          fontWeight="700"
        >
          <textPath
            href="#badge-circle"
            textLength="500"
            lengthAdjust="spacing"
          >
            {badgeText}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[26%] grid place-items-center rounded-full bg-accent font-display text-2xl text-black md:text-3xl">
        {site.initials}
      </div>
    </div>
  );
}
