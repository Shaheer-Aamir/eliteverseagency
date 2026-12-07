import { marqueeItems } from "@/data/content";

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="currentColor" aria-hidden>
      <path d="M12 0c.8 6.7 4.5 10.7 12 12-7.5 1.3-11.2 5.3-12 12-.8-6.7-4.5-10.7-12-12C7.5 10.7 11.2 6.7 12 0Z" />
    </svg>
  );
}

// Lime strip under the hero. The list is rendered twice so the loop is seamless.
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden}>
      {marqueeItems.map((item) => (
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
    <div className="overflow-hidden bg-accent py-4 text-black">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
