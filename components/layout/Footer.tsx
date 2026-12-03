import { navLinks, site, socials } from "@/data/content";
import PillButton from "@/components/ui/PillButton";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 md:px-16">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-12 md:pt-20">
          <div className="md:col-span-6">
            <p className="max-w-[16ch] font-display text-[clamp(2.25rem,4.5vw,4.25rem)] uppercase leading-[0.95]">
              Have a role or a project in mind?
            </p>
            <div className="mt-8">
              <PillButton href="#contact">Let&apos;s talk</PillButton>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-8">
            <p className="text-sm text-paper/50">Navigate</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-base font-semibold transition-colors hover:text-lime"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-sm text-paper/50">Connect</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold transition-colors hover:text-lime"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-base font-semibold transition-colors hover:text-lime"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 text-sm text-paper/50 md:flex-row md:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <a href="#hero" className="transition-colors hover:text-lime">
            Back to top
          </a>
        </div>
      </div>

      {/* Giant name: fades in from the top and ends solid lime at the very bottom */}
      <div
        aria-hidden
        className="pointer-events-none mt-4 -mb-[1vw] select-none whitespace-nowrap text-center font-display text-[30vw] uppercase leading-[1.1]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(198,255,26,0) 8%, rgba(198,255,26,0.22) 45%, #c6ff1a 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
        }}
      >
        {site.firstName}
      </div>
    </footer>
  );
}
