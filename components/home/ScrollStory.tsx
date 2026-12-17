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
      className={`pointer-events-none absolute inset-x-4 bottom-[8vh] mx-auto max-w-md sm:inset-x-8 md:bottom-auto md:top-1/2 md:mx-0 md:-translate-y-1/2 ${
        step.side === "left" ? "md:left-[6vw] md:right-auto" : "md:left-auto md:right-[6vw]"
      }`}
    >
      <motion.div
        style={{ opacity, y, visibility }}
        className="border border-white/10 bg-black/60 p-5 backdrop-blur-md md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none"
      >
        <p className="font-body text-[11px] uppercase tracking-[0.22em] text-brand-crimson">{step.eyebrow}</p>
        <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-brand-text-primary sm:text-3xl md:text-5xl">{step.title}</h2>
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
      className="pointer-events-none absolute left-1/2 top-[14vh] -translate-x-1/2 border border-brand-crimson/60 bg-black/70 px-6 py-4 text-center shadow-[0_0_60px_rgba(168,0,56,0.45)] backdrop-blur-md md:left-[30%] md:top-[22vh]"
    >
      <p className="text-[10px] uppercase tracking-[0.24em] text-brand-text-muted">Lane 7 · Shot 23</p>
      <p className="mt-1 font-heading text-6xl font-bold text-brand-text-primary">10.6</p>
      <p className="mt-1 text-xs text-brand-crimson">Inner ten</p>
    </motion.div>
  );
}

function FinalCta({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (v) => Math.min(1, Math.max(0, (v - 0.88) / 0.06)));
  const y = useTransform(opacity, (o) => (1 - o) * 30);
  return (
    <motion.div style={{ opacity, y, visibility: useTransform(opacity, (o) => (o <= 0.001 ? "hidden" : "visible")) }} className="absolute inset-x-4 bottom-[8vh] mx-auto max-w-xl text-center">
      <h2 className="font-heading text-3xl font-bold text-brand-text-primary md:text-5xl">Ready for your club?</h2>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/contact?intent=demo" className="bg-brand-crimson px-8 py-3 font-heading text-sm font-semibold text-brand-text-primary">
          Book a demonstration
        </Link>
        <Link href="/products" className="border border-white px-8 py-3 font-heading text-sm font-semibold text-brand-text-primary hover:bg-white hover:text-black">
          See the targets
        </Link>
      </div>
    </motion.div>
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

  return (
    <section ref={container} className="relative h-[480vh] bg-brand-bg" aria-label="How a Tech Aim target works">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(168,0,56,0.18),transparent_55%)]" />
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "36px 36px" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 md:inset-x-[18%]">
          <TargetCanvas progress={progressRef} />
        </div>

        {steps.map((s) => (
          <StepText key={s.title} step={s} progress={scrollYProgress} />
        ))}
        <ScorePopup progress={scrollYProgress} />
        <FinalCta progress={scrollYProgress} />

        <motion.p style={{ opacity: hintOpacity }} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-brand-text-muted">
          Scroll
        </motion.p>
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
          <motion.div style={{ width: barWidth }} className="h-full bg-brand-crimson" />
        </div>
      </div>
    </section>
  );
}
