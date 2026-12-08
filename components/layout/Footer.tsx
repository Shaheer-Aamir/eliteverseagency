import { navLinks, site, socials } from "@/data/content";
import PillButton from "@/components/ui/PillButton";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 md:px-16">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-12 md:pt-20">
          <div className="md:col-span-6">
            <p className="max-w-[16ch] font-display text-[clamp(2.25rem,4.5vw,4.25rem)] uppercase leading-[0.95]">
              Ready to grow your business?
            </p>
            <div className="mt-8">
              <PillButton href="#contact">Become a Client</PillButton>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-8">
            <p className="text-sm text-paper/50">Navigate</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-base font-semibold transition-colors hover:text-accent"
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
                    className="text-base font-semibold transition-colors hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold transition-colors hover:text-accent"
                >
                  Our location
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-base font-semibold transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-5 max-w-[24ch] text-sm leading-relaxed text-paper/50">
              {site.address}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 text-sm text-paper/50 md:flex-row md:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <a href="#hero" className="transition-colors hover:text-accent">
            Back to top
          </a>
        </div>
      </div>

      {/* Giant name: stretched to fit the width, fades in from the top and ends solid orange at the bottom */}
      <svg
        aria-hidden
        viewBox="0 0 1000 175"
        className="pointer-events-none mt-6 block w-full select-none px-3 md:px-6"
      >
        <defs>
          <linearGradient id="footer-name" x1="0" x2="0" y1="0" y2="1">
            <stop offset="8%" stopColor="#fbb02e" stopOpacity="0" />
            <stop offset="45%" stopColor="#fbb02e" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#fbb02e" />
          </linearGradient>
        </defs>
        <text
          x="500"
          y="172"
          textAnchor="middle"
          textLength="980"
          lengthAdjust="spacingAndGlyphs"
          fontSize="210"
          fill="url(#footer-name)"
          style={{ fontFamily: "var(--font-display)", textTransform: "uppercase" }}
        >
          ELITE VERSE AGENCY
        </text>
      </svg>
    </footer>
  );
}
