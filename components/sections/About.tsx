import { about } from "@/data/content";
import MaskReveal from "@/components/ui/MaskReveal";

export default function About() {
  return (
    <section id="about" className="bg-surface text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-16 md:py-36">
        <MaskReveal>
          <h2 className="max-w-[16ch] font-display text-[clamp(3.5rem,9.5vw,9.5rem)] uppercase leading-[0.9]">
            {about.heading}
          </h2>
        </MaskReveal>

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-10">
          <p className="max-w-[34ch] text-2xl font-semibold leading-snug md:col-span-5 md:text-3xl">
            {about.lead}
          </p>

          <dl className="md:col-span-7 md:col-start-6">
            {about.blocks.map((block) => (
              <div
                key={block.title}
                className="grid gap-3 border-t border-white/10 py-7 md:grid-cols-[1fr_1.6fr] md:gap-10"
              >
                <dt className="font-display text-3xl uppercase leading-none md:text-4xl">
                  {block.title}
                </dt>
                <dd className="max-w-[52ch] text-base leading-relaxed text-paper/65">
                  {block.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Journey: a true sequence, so it reads left to right as a timeline */}
        <div className="mt-24 md:mt-36">
          <h3 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-none">
            {about.journeyTitle}
          </h3>

          <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-4 md:gap-8">
            {about.journey.map((step) => (
              <li key={step.title} className="relative border-t-2 border-white/25 pt-6">
                <span
                  className="absolute -top-[7px] left-0 size-3 rounded-full bg-accent ring-4 ring-surface"
                  aria-hidden
                />
                <h4 className="font-display text-2xl uppercase leading-none md:text-3xl">
                  {step.title}
                </h4>
                <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-paper/65">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
