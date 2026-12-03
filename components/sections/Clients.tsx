import { clients, clientsSection, type Client } from "@/data/content";
import MaskReveal from "@/components/ui/MaskReveal";

// Logos are white silhouettes by default and show their real colors on hover.
// Each tile switches to a light or dark background so every logo stays readable.
// Logos are shown as clean white silhouettes (Cafe 74 as a grey tone), with no hover effect.
function LogoTile({ client }: { client: Client }) {
  const mono =
    client.mono === "gray"
      ? "[filter:grayscale(1)_brightness(2.4)]"
      : "[filter:brightness(0)_invert(1)]";

  return (
    <li className="flex h-24 w-44 shrink-0 items-center justify-center rounded-2xl border border-white/10 px-6 md:h-28 md:w-52">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/clients/${client.file}.png`}
        alt={client.name}
        width={client.w}
        height={client.h}
        loading="lazy"
        draggable={false}
        className={`max-h-12 w-auto max-w-full object-contain opacity-60 md:max-h-14 ${mono}`}
      />
    </li>
  );
}

function Row({
  items,
  className,
}: {
  items: Client[];
  className: string;
}) {
  // Four copies in two identical halves so the -50% loop is seamless on wide screens.
  const half = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center gap-4 pr-4"
      aria-hidden={hidden || undefined}
    >
      {[0, 1].flatMap((n) =>
        items.map((c) => <LogoTile key={`${c.file}-${n}`} client={c} />),
      )}
    </ul>
  );

  return (
    <div className="logo-track overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <div className={`flex w-max ${className}`}>
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}

export default function Clients() {
  const mid = Math.ceil(clients.length / 2);

  return (
    <section id="clients" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 md:px-16">
        <div className="border-t border-white/10 pb-12 pt-20 md:pb-16 md:pt-28">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <MaskReveal className="md:col-span-8">
              <h2 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] uppercase leading-[0.92]">
                {clientsSection.heading}
              </h2>
            </MaskReveal>
            <p className="max-w-[38ch] text-lg leading-relaxed text-paper/70 md:col-span-4 md:justify-self-end">
              {clientsSection.intro}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 pb-24 md:pb-32">
        <Row items={clients.slice(0, mid)} className="animate-marquee-slow" />
        <Row items={clients.slice(mid)} className="animate-marquee-rev" />
      </div>
    </section>
  );
}
