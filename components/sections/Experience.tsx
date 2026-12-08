import { experience } from "@/data/content";
import MaskReveal from "@/components/ui/MaskReveal";
import ServiceCard from "@/components/ui/ServiceCard";
import {
  BrowserVisual,
  CodeVisual,
  FlowVisual,
  GrowthVisual,
  PipelineVisual,
} from "@/components/ui/ServiceVisuals";

export default function Experience() {
  const c = experience.cards;

  return (
    <section id="services" className="bg-surface text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-16 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <MaskReveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(3.5rem,9.5vw,9.5rem)] uppercase leading-[0.9]">
              {experience.heading}
            </h2>
          </MaskReveal>
          <p className="max-w-[36ch] text-lg leading-relaxed text-paper/65 md:col-span-4 md:justify-self-end">
            {experience.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-12">
          <ServiceCard
            {...c.software}
            layout="split"
            titleClassName="text-[clamp(2.5rem,4vw,4rem)]"
            visual={<CodeVisual />}
            className="md:col-span-8 md:min-h-[460px]"
          />
          <ServiceCard
            {...c.web}
            visual={<BrowserVisual />}
            className="md:col-span-4 md:min-h-[460px]"
          />

          <ServiceCard
            {...c.ai}
            visual={<FlowVisual />}
            className="md:col-span-4 md:min-h-[440px]"
          />
          <ServiceCard
            {...c.bizdev}
            visual={<PipelineVisual />}
            className="md:col-span-4 md:min-h-[440px]"
          />
          <ServiceCard
            {...c.growth}
            visual={<GrowthVisual />}
            className="md:col-span-4 md:min-h-[440px]"
          />
        </div>
      </div>
    </section>
  );
}
