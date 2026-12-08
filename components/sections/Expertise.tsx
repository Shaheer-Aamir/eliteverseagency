import { expertise } from "@/data/content";
import LiveGroup from "@/components/ui/LiveGroup";
import MaskReveal from "@/components/ui/MaskReveal";

// Each row flips to accent on hover, echoing the strips in the Ethan Brady reference.
export default function Expertise() {
  return (
    <section id="expertise" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-16 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <MaskReveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(3.5rem,9.5vw,9.5rem)] uppercase leading-[0.9] text-accent">
              {expertise.heading}
            </h2>
          </MaskReveal>
          <p className="max-w-[36ch] text-lg leading-relaxed text-paper/70 md:col-span-4 md:justify-self-end">
            {expertise.intro}
          </p>
        </div>

        <ul className="mt-16 border-t border-white/15 md:mt-24">
          {expertise.groups.map((group) => (
            <LiveGroup
              key={group.title}
              className="border-b border-white/15 transition-colors duration-300 hv:border-accent hv:bg-accent hv:text-black"
            >
              <div className="grid gap-4 px-0 py-8 transition-[padding] duration-300 md:grid-cols-12 md:items-center md:gap-8 md:py-10 gh:px-4 md:gh:px-8">
                <h3 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-none md:col-span-6">
                  {group.title}
                </h3>
                <div className="flex flex-col gap-4 md:col-span-6">
                  <p className="max-w-[44ch] text-base leading-relaxed text-paper/70 transition-colors gh:text-black/75">
                    {group.text}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-white/25 px-4 py-1.5 text-sm font-semibold transition-colors gh:border-black/40"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </LiveGroup>
          ))}
        </ul>
      </div>
    </section>
  );
}
