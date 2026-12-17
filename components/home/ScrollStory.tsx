"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";

const TargetCanvas = dynamic(() => import("./TargetCanvas"), { ssr: false });

type Step = { from: number; to: number; eyebrow: string; title: string; body: string; side: "left" | "right" };

const steps: Step[] = [
  {
    from: 0,
    to: 0.2,
    eyebrow: "Tech Aim · South Africa",
    title: "Every shot. Scored instantly.",
    body: "Electronic targets for air rifle, air pistol and 50m small-bore. No paper, no walking downrange, no arguments.",
    side: "left",
  },
  {
    from: 0.24,
    to: 0.48,
    eyebrow: "Inside the target",
    title: "Sensors find the shot",
    body: "Sensors behind the target face locate each shot and send it straight to the scoring screen.",
    side: "right",
  },
  {
    from: 0.52,
    to: 0.66,
    eyebrow: "Built for the range",
    title: "Tough housing, simple mounting",
    body: "A solid housing with a standard lane bracket. Connects to the control hub by cable or Bluetooth.",
    side: "left",
  },
  {
    from: 0.68,
    to: 0.86,
    eyebrow: "Live result",
    title: "The score appears straight away",
    body: "Shooter, coach and spectators see the same shot at the same moment.",
    side: "right",
  },
];

function band(v: number, a: number, b: number, c: number, d: number) {
  if (v <= a || v >= d) return 0;
  if (v < b) return (v - a) / (b - a);
  if (v > c) return 1 - (v - c) / (d - c);
  return 1;
}

function StepText({ step, progress }: { step: Step; progress: MotionValue<number> }) {
  const fade = 0.04;
  const first = step.from === 0;
  const a = first ? -1 : step.from - fade;
  const b = first ? -0.5 : step.from + fade;
  const c = step.to - fade;
  const d = step.to + fade;
  const opacity = useTransform(progress, (v) => band(v, a, b, c, d));
  const y = useTransform(progress, (v) => (v < (first ? 0 : step.from + fade) ? (1 - band(v, a, b, c, d)) * 40 : (1 - band(v, a, b, c, d)) * -40));
  const visibility = useTransform(opacity, (o) => (o <= 0.001 ? "hidden" : "visible"));
  return (
    <div
      className={`pointer-events-none absolute inset-x-4 bottom-[12vh] md:bottom-[8vh] mx-auto max-w-md sm:inset-x-8 md:bottom-auto md:top-1/2 md:mx-0 md:-translate-y-1/2 ${
        step.side === "left" ? "md:left-[6vw] md:right-auto" : "md:left-auto md:right-[6vw]"
      }`}
    >
      <motion.div
        style={{ opacity, y, visibility }}
        className="border border-brand-crimson/30 bg-black/60 p-5 shadow-[0_0_40px_rgba(168,0,56,0.18)] backdrop-blur-md md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-crimson">
          <span className="text-brand-text-muted">{"// "}{String(steps.indexOf(step) + 1).padStart(2, "0")}</span> {step.eyebrow}
        </p>
        <h2 className="mt-3 bg-gradient-to-br from-white via-white to-[#ff3d7f] bg-clip-text font-heading text-2xl font-bold leading-tight text-transparent sm:text-3xl md:text-5xl">
          {step.title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-brand-text-body sm:text-base md:mt-4 md:text-lg md:leading-7">{step.body}</p>
      </motion.div>
    </div>
  );
}

function ScorePopup({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (v) => band(v, 0.7, 0.75, 0.86, 0.9));
  const scale = useTransform(progress, (v) => 0.6 + 0.4 * Math.min(1, Math.max(0, (v - 0.7) / 0.06)));
  return (
    <motion.div
      style={{ opacity, scale }}
      className="pointer-events-none absolute left-3 top-[30vh] scale-75 bg-black/70 md:left-[30%] md:scale-100 px-6 py-4 text-center shadow-[0_0_60px_rgba(168,0,56,0.45)] backdrop-blur-md md:left-[30%] md:top-[22vh]"
    >
      <Corners />
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-text-muted">Lane 07 · Shot 23</p>
      <p className="mt-1 font-mono text-6xl font-bold text-brand-text-primary [text-shadow:0_0_24px_rgba(255,61,127,0.7)]">10.6</p>
      <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-[#ff3d7f]">Inner ten</p>
    </motion.div>
  );
}

function FinalCta({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (v) => Math.min(1, Math.max(0, (v - 0.88) / 0.06)));
  const y = useTransform(opacity, (o) => (1 - o) * 30);
  return (
    <motion.div style={{ opacity, y, visibility: useTransform(opacity, (o) => (o <= 0.001 ? "hidden" : "visible")) }} className="absolute inset-x-4 bottom-[12vh] md:bottom-[8vh] mx-auto max-w-xl text-center">
      <h2 className="font-heading text-3xl font-bold text-brand-text-primary md:text-5xl">Ready for your club?</h2>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/contact?intent=demo" className="bg-gradient-to-r from-brand-crimson to-[#ff3d7f] px-8 py-3 font-heading text-sm font-semibold text-brand-text-primary shadow-[0_0_30px_rgba(255,61,127,0.45)]">
          Book a demonstration
        </Link>
        <Link href="/products" className="border border-white px-8 py-3 font-heading text-sm font-semibold text-brand-text-primary hover:bg-white hover:text-black">
          See the targets
        </Link>
      </div>
    </motion.div>
  );
}

function Corners({ className = "border-[#ff3d7f]" }: { className?: string }) {
  const c = `absolute h-3 w-3 ${className}`;
  return (
    <>
      <span className={`${c} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${c} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${c} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${c} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  );
}

const chapters = [
  { label: "Target", at: 0.02 },
  { label: "Inside", at: 0.36 },
  { label: "Build", at: 0.59 },
  { label: "Score", at: 0.78 },
  { label: "Start", at: 0.97 },
];

function HudReadout({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(progress, (v) => `X ${(Math.sin(v * 9) * 12).toFixed(2)}`);
  const y = useTransform(progress, (v) => `Y ${(Math.cos(v * 7) * 9).toFixed(2)}`);
  const pct = useTransform(progress, (v) => `${Math.round(v * 100).toString().padStart(3, "0")}%`);
  return (
    <div className="pointer-events-none absolute left-5 top-24 hidden font-mono text-[10px] uppercase leading-5 tracking-[0.2em] text-brand-text-muted md:block">
      <p className="flex items-center gap-2 text-[#ff3d7f]">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff3d7f]" /> System online
      </p>
      <p>Lane 07 · 10 m</p>
      <motion.p>{x}</motion.p>
      <motion.p>{y}</motion.p>
      <motion.p className="text-brand-text-primary">{pct}</motion.p>
    </div>
  );
}

function ChapterNav({ progress, onJump }: { progress: MotionValue<number>; onJump: (at: number) => void }) {
  return (
    <nav aria-label="Jump to part" className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-auto md:left-auto md:right-5 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:flex-col md:gap-4">
      {chapters.map((c, i) => (
        <ChapterDot key={c.label} c={c} next={chapters[i + 1]?.at ?? 1.1} progress={progress} onJump={onJump} />
      ))}
    </nav>
  );
}

function ChapterDot({
  c,
  next,
  progress,
  onJump,
}: {
  c: { label: string; at: number };
  next: number;
  progress: MotionValue<number>;
  onJump: (at: number) => void;
}) {
  const start = c.at - 0.08;
  const active = useTransform(progress, (v) => v >= start && v < next - 0.08);
  const bg = useTransform(active, (a) => (a ? "#ff3d7f" : "rgba(255,255,255,0.25)"));
  const w = useTransform(active, (a) => (a ? 28 : 10));
  const op = useTransform(active, (a) => (a ? 1 : 0.55));
  return (
    <button type="button" onClick={() => onJump(c.at)} className="group flex items-center gap-2 py-2 md:flex-row-reverse" aria-label={`Go to ${c.label}`}>
      <motion.span style={{ backgroundColor: bg, width: w }} className="block h-[3px] rounded-full shadow-[0_0_10px_rgba(255,61,127,0.6)]" />
      <motion.span style={{ opacity: op }} className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-primary md:inline">
        {c.label}
      </motion.span>
    </button>
  );
}

export default function ScrollStory() {
  const container = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progressRef.current = v;
  });
  const hintOpacity = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.05));
  const barWidth = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  const jump = (at: number) => {
    const el = container.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + range * at, behavior: "smooth" });
  };

  return (
    <section ref={container} className="relative h-[340vh] bg-brand-bg" aria-label="How a Tech Aim target works">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(168,0,56,0.18),transparent_55%)]" />
        <div
          className="absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,61,127,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,61,127,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 h-24 animate-[scan_6s_linear_infinite] bg-gradient-to-b from-transparent via-[#ff3d7f]/10 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-4 top-20 hidden md:block" aria-hidden="true">
          <Corners className="border-white/30 !h-6 !w-6" />
        </div>
        <div className="absolute inset-0 md:inset-x-[18%]">
          <TargetCanvas progress={progressRef} />
        </div>

        <HudReadout progress={scrollYProgress} />
        <ChapterNav progress={scrollYProgress} onJump={jump} />
        <button
          type="button"
          onClick={() => jump(1.02)}
          className="absolute right-4 top-24 z-20 border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-primary backdrop-blur hover:border-[#ff3d7f]"
        >
          Skip ↓
        </button>
        {steps.map((s) => (
          <StepText key={s.title} step={s} progress={scrollYProgress} />
        ))}
        <ScorePopup progress={scrollYProgress} />
        <FinalCta progress={scrollYProgress} />

        <motion.p style={{ opacity: hintOpacity }} className="absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-brand-text-muted md:bottom-8">
          Scroll to explore
        </motion.p>
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
          <motion.div style={{ width: barWidth }} className="h-full bg-gradient-to-r from-brand-crimson to-[#ff3d7f] shadow-[0_0_12px_#ff3d7f]" />
        </div>
      </div>
    </section>
  );
}
