"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- helpers ---------- */

function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1.4,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const c = animate(0, to, {
      duration,
      ease,
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [to, duration]);
  return (
    <>
      {prefix}
      {v.toLocaleString()}
      {suffix}
    </>
  );
}

// Smooth line through points using midpoint cubic curves.
function smooth(pts: [number, number][]) {
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${d} C${mx} ${py}, ${mx} ${y}, ${x} ${y}`;
  }, "");
}

/* ---------- tabs ---------- */

type TabId = "overview" | "pipeline" | "automations" | "websites";

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "M3 13h8V3H3zm10 8h8V11h-8zM3 21h8v-6H3zm10-18v6h8V3z" },
  { id: "pipeline", label: "Pipeline", icon: "M3 4h18l-7 8v6l-4 2v-8z" },
  { id: "automations", label: "Automations", icon: "M13 2 4 14h7l-1 8 9-12h-7z" },
  { id: "websites", label: "Websites", icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 0c3 3 4.5 6.3 4.5 10S15 19 12 22m0-20C9 5 7.500 8.300 7.500 12S9 19 12 22M2 12h20" },
];

const revenue = [22, 30, 27, 41, 38, 54, 50, 66, 74, 71, 90, 108];
const traffic = [34, 38, 45, 42, 56, 60, 68, 66, 80, 86, 92, 100];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ---------- panels ---------- */

function Overview() {
  const W = 400;
  const H = 150;
  const max = 120;
  const toPts = (arr: number[]) =>
    arr.map((v, i) => [(i / (arr.length - 1)) * W, H - (v / max) * H] as [number, number]);
  const rp = toPts(revenue);
  const tp = toPts(traffic);
  const [idx, setIdx] = useState(revenue.length - 1);
  const boxRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    const t = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setIdx(Math.round(t * (revenue.length - 1)));
  };

  const kpis = [
    { label: "Revenue", to: 128, prefix: "+", suffix: "%" },
    { label: "New leads", to: 342, prefix: "", suffix: "" },
    { label: "Conversion", to: 8, prefix: "", suffix: ".4%" },
  ];

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-2.5">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-paper/50">{k.label}</p>
            <p className="mt-1 font-display text-2xl leading-none text-paper md:text-[28px]">
              <CountUp to={k.to} prefix={k.prefix} suffix={k.suffix} />
            </p>
          </div>
        ))}
      </div>

      <div className="relative flex-1 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-paper/50">
          <span className="uppercase tracking-wider">Growth, last 12 months</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-accent" />Revenue</span>
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-sky" />Traffic</span>
          </span>
        </div>

        <div
          ref={boxRef}
          onMouseMove={onMove}
          onMouseLeave={() => setIdx(revenue.length - 1)}
          className="relative h-[150px] cursor-crosshair md:h-[170px]"
        >
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            <defs>
              <linearGradient id="rev-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fbb02e" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#fbb02e" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgba(255,255,255,0.07)" vectorEffect="non-scaling-stroke" />
            ))}
            <motion.path
              d={`${smooth(rp)} L${W} ${H} L0 ${H} Z`}
              fill="url(#rev-fill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            />
            <motion.path
              d={smooth(tp)}
              stroke="#6f9be0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease }}
            />
            <motion.path
              d={smooth(rp)}
              stroke="#fbb02e"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease }}
            />
          </svg>

          {/* crosshair + tooltip */}
          <div
            className="pointer-events-none absolute inset-y-0 w-px bg-white/20 transition-[left] duration-150"
            style={{ left: `${(idx / (revenue.length - 1)) * 100}%` }}
          />
          <div
            className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-accent shadow-[0_0_14px_rgba(251,176,46,0.9)] transition-all duration-150"
            style={{
              left: `${(idx / (revenue.length - 1)) * 100}%`,
              top: `${(1 - revenue[idx] / max) * 100}%`,
            }}
          />
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border border-white/15 bg-ink/95 px-2.5 py-1.5 text-[10px] leading-tight shadow-lg transition-all duration-150"
            style={{
              left: `${Math.min(88, Math.max(12, (idx / (revenue.length - 1)) * 100))}%`,
              top: `${Math.max(0, (1 - revenue[idx] / max) * 100 - 34)}%`,
            }}
          >
            <p className="font-semibold text-paper/60">{months[idx]}</p>
            <p className="font-bold text-accent">${(revenue[idx] * 0.42).toFixed(1)}k</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const stages = [
  { label: "Leads", w: 100, n: 342 },
  { label: "Calls", w: 68, n: 232 },
  { label: "Proposals", w: 42, n: 144 },
  { label: "Won", w: 24, n: 82 },
];
const feed = [
  { t: "New lead", d: "Dental clinic, Texas", c: "text-sky" },
  { t: "Call booked", d: "Home services, Florida", c: "text-accent" },
  { t: "Deal won", d: "Healthcare, New York", c: "text-accent" },
  { t: "New lead", d: "E-commerce, London", c: "text-sky" },
  { t: "Proposal sent", d: "Construction, Ohio", c: "text-sky" },
];

function Pipeline() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const id = setInterval(() => setN((v) => v + 1), 1800);
    return () => clearInterval(id);
  }, []);
  const visible = Array.from({ length: 3 }, (_, i) => ({ ...feed[(n - i) % feed.length], key: n - i }));

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="space-y-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        {stages.map((s, i) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="w-16 text-[11px] font-semibold text-paper/60">{s.label}</span>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full rounded-full ${i === stages.length - 1 ? "bg-accent" : "bg-sky/80"}`}
                initial={{ width: "4%" }}
                animate={{ width: `${s.w}%` }}
                transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}
              />
            </div>
            <span className="w-9 text-right text-[11px] font-bold text-paper">
              <CountUp to={s.n} duration={1.2} />
            </span>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-paper/50">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-accent" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Live activity
        </p>
        <ul className="space-y-1.5">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((f) => (
              <motion.li
                key={f.key}
                layout
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.4, ease }}
                className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 text-xs"
              >
                <span className={`font-bold ${f.c}`}>{f.t}</span>
                <span className="text-paper/60">{f.d}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

const logs = ["Form submitted", "Lead scored by AI", "CRM updated", "Welcome email sent", "Call booked"];

function Automations() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % (logs.length + 2)), 800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2">
        <svg viewBox="0 0 320 130" className="h-[120px] w-full md:h-[135px]" fill="none" aria-hidden>
          <path className="flow-live" d="M52 65 H128" stroke="rgba(244,246,250,0.4)" strokeWidth="2" />
          <path className="flow-live" d="M192 65 C 222 65, 222 28, 262 28" stroke="#6f9be0" strokeWidth="2" />
          <path className="flow-live" d="M192 65 C 222 65, 222 102, 262 102" stroke="#6f9be0" strokeWidth="2" />
          <circle cx="40" cy="65" r="14" stroke="rgba(244,246,250,0.55)" strokeWidth="2" />
          <circle cx="160" cy="65" r="28" fill="rgba(251,176,46,0.18)" stroke="#fbb02e" strokeWidth="2" />
          <circle cx="160" cy="65" r="28" stroke="#fbb02e" strokeWidth="2" className="origin-center animate-ping-soft" style={{ transformOrigin: "160px 65px" }} />
          <path d="M150 65 l7 7 l13 -14" stroke="#fbb02e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="274" cy="28" r="12" stroke="rgba(244,246,250,0.55)" strokeWidth="2" />
          <circle cx="274" cy="102" r="12" stroke="rgba(244,246,250,0.55)" strokeWidth="2" />
          <text x="40" y="100" textAnchor="middle" fontSize="9" fill="rgba(244,246,250,0.55)">Trigger</text>
          <text x="160" y="116" textAnchor="middle" fontSize="9" fill="rgba(244,246,250,0.55)">AI</text>
          <text x="296" y="32" fontSize="9" fill="rgba(244,246,250,0.55)" textAnchor="end" dx="-18">CRM</text>
          <text x="296" y="106" fontSize="9" fill="rgba(244,246,250,0.55)" textAnchor="end" dx="-18">Email</text>
        </svg>
      </div>
      <ul className="flex-1 space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        {logs.map((l, i) => {
          const done = step > i;
          return (
            <li key={l} className={`flex items-center gap-2.5 text-xs transition-opacity duration-300 ${done ? "opacity-100" : "opacity-35"}`}>
              <span className={`grid size-4 place-items-center rounded-full text-[9px] font-black transition-colors duration-300 ${done ? "bg-accent text-black" : "border border-white/30"}`}>
                {done ? "✓" : ""}
              </span>
              <span className="font-semibold text-paper">{l}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Ring({ value, label, delay }: { value: number; label: string; delay: number }) {
  const r = 24;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative size-16">
        <svg viewBox="0 0 60 60" className="size-full -rotate-90" fill="none" aria-hidden>
          <circle cx="30" cy="30" r={r} stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
          <motion.circle
            cx="30" cy="30" r={r} stroke="#fbb02e" strokeWidth="5" strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - value / 100) }}
            transition={{ duration: 1.2, ease, delay }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-xl text-paper">
          <CountUp to={value} duration={1.2} />
        </span>
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-paper/55">{label}</span>
    </div>
  );
}

function Websites() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2 h-2 flex-1 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          <motion.div
            className="col-span-3 h-14 rounded-lg bg-gradient-to-r from-accent to-accent/60"
            initial={{ y: -20, rotate: -3, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease }}
          />
          <motion.div className="col-span-2 h-2.5 rounded-full bg-white/25" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.15 }} />
          <motion.div className="h-2.5 rounded-full bg-sky/50" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.2 }} />
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-12 rounded-lg border border-sky/40"
              initial={{ y: 18, opacity: 0, rotate: i === 0 ? 4 : i === 2 ? -4 : 0 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.3 + i * 0.1 }}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-1 items-center justify-around rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
        <Ring value={98} label="Speed" delay={0.2} />
        <Ring value={100} label="SEO" delay={0.35} />
        <Ring value={96} label="Access." delay={0.5} />
      </div>
    </div>
  );
}

/* ---------- shell ---------- */

export default function HeroDashboard() {
  const [active, setActive] = useState<TabId>("overview");
  const [paused, setPaused] = useState(false);

  // Auto-cycle the panels until the visitor takes over.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => tabs[(tabs.findIndex((t) => t.id === a) + 1) % tabs.length].id);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  // Subtle 3D tilt that follows the cursor.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="relative [perspective:1400px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.45 }}
        className="relative overflow-hidden rounded-[22px] border border-white/12 bg-ink-2/85 shadow-[0_40px_120px_-30px_rgba(111,155,224,0.35)] backdrop-blur-xl"
      >
        {/* window bar */}
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="mx-auto rounded-full bg-white/[0.06] px-4 py-1 text-[10px] font-semibold text-paper/50">
            eliteverse / growth-dashboard
          </span>
        </div>

        <div className="flex min-h-[380px] md:min-h-[430px]">
          {/* sidebar */}
          <nav aria-label="Dashboard views" className="flex w-12 shrink-0 flex-col items-center gap-2 border-r border-white/10 py-3 md:w-[148px] md:items-stretch md:px-3">
            {tabs.map((t) => {
              const on = t.id === active;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActive(t.id);
                    setPaused(true);
                  }}
                  aria-pressed={on}
                  aria-label={t.label}
                  className={`relative flex items-center gap-2.5 rounded-lg p-2.5 text-xs font-bold transition-colors ${
                    on ? "text-black" : "text-paper/60 hover:bg-white/5 hover:text-paper"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 -z-0 rounded-lg bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <svg viewBox="0 0 24 24" className="relative size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={t.icon} />
                  </svg>
                  <span className="relative hidden md:inline">{t.label}</span>
                </button>
              );
            })}
          </nav>

          {/* panel */}
          <div className="relative flex-1 p-3 md:p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="h-full"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
              >
                {active === "overview" && <Overview />}
                {active === "pipeline" && <Pipeline />}
                {active === "automations" && <Automations />}
                {active === "websites" && <Websites />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* floating chips */}
      <motion.div
        className="absolute -right-3 -top-7 z-10 hidden md:block"
        style={{ transform: "translateZ(60px)" }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 1.3 }}
      >
        <div className="animate-float flex items-center gap-2.5 rounded-2xl border border-white/15 bg-ink/90 px-3.5 py-2.5 shadow-xl backdrop-blur">
          <span className="grid size-8 place-items-center rounded-full bg-sky/20 text-sky">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 5 5L20 7" /></svg>
          </span>
          <span className="text-xs leading-tight">
            <b className="block text-paper">Site deployed</b>
            <span className="text-paper/55">Score 98 / 100</span>
          </span>
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-3 bottom-16 z-10 hidden md:block"
        style={{ transform: "translateZ(80px)" }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 1.5 }}
      >
        <div className="animate-float-delay flex items-center gap-2.5 rounded-2xl border border-accent/40 bg-ink/90 px-3.5 py-2.5 shadow-xl backdrop-blur">
          <span className="grid size-8 place-items-center rounded-full bg-accent font-display text-sm text-black">+1</span>
          <span className="text-xs leading-tight">
            <b className="block text-paper">New client lead</b>
            <span className="text-paper/55">just now</span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
