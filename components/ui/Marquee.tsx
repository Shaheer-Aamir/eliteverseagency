import { marqueeItems } from "@/data/content";

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="currentColor" aria-hidden>
      <path d="M12 0c.8 6.7 4.5 10.7 12 12-7.5 1.3-11.2 5.3-12 12-.8-6.7-4.5-10.7-12-12C7.5 10.7 11.2 6.7 12 0Z" />
    </svg>
  );
}

// One strip. The list is rendered twice so the loop is seamless.
function Strip({
  items,
  className,
  motion,
  duration,
}: {
  items: string[];
  className: string;
  motion: "animate-marquee" | "animate-marquee-rev";
  duration: string;
}) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8">
          <span className="font-display text-3xl uppercase leading-none md:text-4xl">
            {item}
          </span>
          <Star />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={`absolute left-[-15%] top-1/2 w-[130%] -translate-y-1/2 overflow-hidden py-4 text-ink ${className}`}
    >
      <div
        className={`flex w-max ${motion}`}
        style={{ animationDuration: duration }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

// Two crossing ribbons under the hero: orange runs right to left on top,
// light blue runs left to right underneath.
export default function Marquee() {
  const reversed = [...marqueeItems].reverse();
  return (
    <div
      className="relative h-[170px] overflow-hidden bg-surface md:h-[250px]"
      aria-label="What we do"
    >
      <Strip
        items={reversed}
        motion="animate-marquee-rev"
        duration="46s"
        className="z-10 rotate-[3deg] bg-sky shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
      />
      <Strip
        items={marqueeItems}
        motion="animate-marquee"
        duration="38s"
        className="z-20 -rotate-[3deg] bg-accent shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
      />
    </div>
  );
}
