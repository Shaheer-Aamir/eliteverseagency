// Small hover-driven illustrations, one per service card.
// They all key off the parent's `group` class, so they animate when the card is hovered.

const codeLines: { kw: string; rest: string }[] = [
  { kw: "const", rest: " client = await listen();" },
  { kw: "const", rest: " plan = design(client.goals);" },
  { kw: "const", rest: " app = build(plan);" },
  { kw: "await", rest: " test(app);" },
  { kw: "deploy", rest: '(app, "production");' },
  { kw: "//", rest: " shipped. next one." },
];

export function CodeVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-lime" />
      </div>
      <pre className="px-4 py-5 font-mono text-[12px] leading-7 md:text-[13px]">
        {codeLines.map((line, i) => (
          <div
            key={i}
            className="-translate-x-2 opacity-25 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <span className="text-lime">{line.kw}</span>
            <span className="text-paper/80">{line.rest}</span>
          </div>
        ))}
        <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-lime" />
      </pre>
    </div>
  );
}

// A mini browser whose blocks start scattered and snap into a layout on hover.
export function BrowserVisual() {
  const piece =
    "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-black/60">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-2 h-2 flex-1 rounded-full bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        <div
          className={`${piece} col-span-3 h-12 -translate-y-3 rotate-[-3deg] rounded-lg bg-lime/40 group-hover:translate-y-0 group-hover:rotate-0 group-hover:bg-lime`}
        />
        <div
          className={`${piece} col-span-2 h-2.5 translate-x-4 rounded-full bg-white/25 delay-75 group-hover:translate-x-0`}
        />
        <div
          className={`${piece} col-start-1 col-span-1 h-2.5 -translate-x-3 rounded-full bg-white/15 delay-100 group-hover:translate-x-0`}
        />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`${piece} h-12 rounded-lg border border-white/15 group-hover:border-lime/60 ${
              i === 0
                ? "translate-y-3 rotate-3"
                : i === 1
                  ? "translate-y-5"
                  : "translate-y-2 -rotate-3"
            } group-hover:translate-y-0 group-hover:rotate-0`}
            style={{ transitionDelay: `${150 + i * 80}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

// Three connected nodes. On hover the lines flow and the middle node pulses.
export function FlowVisual() {
  return (
    <svg viewBox="0 0 320 160" className="size-full" fill="none" aria-hidden>
      <path
        className="flow-line"
        d="M50 80 H130"
        stroke="rgba(243,242,238,0.35)"
        strokeWidth="2"
      />
      <path
        className="flow-line"
        d="M190 80 C 220 80, 220 40, 260 40"
        stroke="rgba(243,242,238,0.35)"
        strokeWidth="2"
      />
      <path
        className="flow-line"
        d="M190 80 C 220 80, 220 120, 260 120"
        stroke="rgba(243,242,238,0.35)"
        strokeWidth="2"
      />
      <circle cx="40" cy="80" r="14" stroke="rgba(243,242,238,0.5)" strokeWidth="2" />
      <circle
        cx="160"
        cy="80"
        r="26"
        className="fill-lime/20 stroke-lime transition-all duration-500 group-hover:fill-lime"
        strokeWidth="2"
      />
      <path
        d="M152 80 l6 6 l11 -12"
        className="stroke-lime transition-colors duration-500 group-hover:stroke-black"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="272" cy="40" r="12" stroke="rgba(243,242,238,0.5)" strokeWidth="2" />
      <circle cx="272" cy="120" r="12" stroke="rgba(243,242,238,0.5)" strokeWidth="2" />
    </svg>
  );
}

// A pipeline that narrows from leads to won deals. Bars grow on hover.
export function PipelineVisual() {
  const rows = [
    { label: "Leads", w: "100%" },
    { label: "Calls", w: "72%" },
    { label: "Proposals", w: "48%" },
    { label: "Won", w: "26%" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {rows.map((r, i) => (
        <div key={r.label} className="flex items-center gap-3">
          <span className="w-16 text-xs font-semibold text-paper/60">
            {r.label}
          </span>
          <div className="h-3 flex-1 rounded-full bg-white/10">
            <div
              className={`h-full w-[12%] rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[var(--w)] ${
                i === rows.length - 1 ? "bg-lime" : "bg-paper/60"
              }`}
              style={
                {
                  "--w": r.w,
                  transitionDelay: `${i * 110}ms`,
                } as React.CSSProperties
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// A rising line that draws itself on hover, ending in a lime dot.
export function GrowthVisual() {
  return (
    <svg viewBox="0 0 320 160" className="size-full" fill="none" aria-hidden>
      {[40, 80, 120].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" />
      ))}
      <path
        d="M10 140 L70 112 L120 124 L180 76 L230 88 L300 24"
        pathLength={1}
        stroke="#c6ff1a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="[stroke-dasharray:1] [stroke-dashoffset:0.75] transition-[stroke-dashoffset] duration-[1200ms] ease-out group-hover:[stroke-dashoffset:0]"
      />
      <circle
        cx="300"
        cy="24"
        r="7"
        className="fill-lime opacity-0 transition-opacity delay-1000 duration-300 group-hover:opacity-100"
      />
    </svg>
  );
}
