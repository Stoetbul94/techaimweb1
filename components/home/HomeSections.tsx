"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Gauge, MonitorSmartphone, Target, Users } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import LiveScoreboard from "./LiveScoreboard";
import { images } from "@/lib/imageRegistry";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const products = [
  {
    slug: "match-10",
    name: "Match 10",
    line: "10m air rifle & air pistol",
    img: images.products.ta10Pro.front,
  },
  {
    slug: "match-50",
    name: "Match 50",
    line: "50m small-bore rifle",
    img: images.products.ta50.front,
  },
];

const benefits = [
  { icon: Target, title: "Scored for you", body: "Every shot is scored automatically. No paper to count, no disputes." },
  { icon: MonitorSmartphone, title: "On any screen", body: "Shooter screen, coach tablet and a big screen for spectators." },
  { icon: Gauge, title: "Train smarter", body: "Groups, trends and session history show what to work on next." },
  { icon: Users, title: "Run club matches", body: "Run a whole range and publish results the moment the match ends." },
];

export default function HomeSections() {
  return (
    <>
      {/* products */}
      <section className="relative bg-brand-bg py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p {...reveal} className="font-body text-xs uppercase tracking-[0.22em] text-brand-crimson">
            The targets
          </motion.p>
          <motion.h2 {...reveal} className="mt-4 max-w-2xl font-heading text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] text-brand-text-primary">
            Two targets. One scoring system.
          </motion.h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {products.map((p, i) => (
              <motion.div key={p.slug} {...reveal} transition={{ ...reveal.transition, delay: i * 0.12 }}>
                <TiltCard className="group relative overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01]">
                  <Link href={`/products/${p.slug}`} className="block">
                    <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.12),transparent_60%)]">
                      <Image
                        src={p.img.webp}
                        alt={p.img.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-8 transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-end justify-between border-t border-white/10 p-6">
                      <div>
                        <h3 className="font-heading text-3xl font-bold text-brand-text-primary">{p.name}</h3>
                        <p className="mt-1 text-brand-text-body">{p.line}</p>
                      </div>
                      <span className="grid h-11 w-11 place-items-center border border-brand-crimson text-brand-crimson transition group-hover:bg-brand-crimson group-hover:text-brand-text-primary">
                        <ArrowRight size={18} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* benefits + live widget */}
      <section className="relative overflow-hidden border-t border-white/5 bg-brand-elevated py-24 lg:py-32">
        <div className="absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-brand-crimson/20 blur-[140px]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <motion.p {...reveal} className="font-body text-xs uppercase tracking-[0.22em] text-brand-crimson">
              Why clubs switch
            </motion.p>
            <motion.h2 {...reveal} className="mt-4 font-heading text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-[1.05] text-brand-text-primary">
              Less admin. More shooting.
            </motion.h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: i * 0.08 }}
                  className="border border-white/10 bg-white/[0.03] p-5 backdrop-blur"
                >
                  <b.icon className="h-6 w-6 text-brand-crimson" />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-brand-text-primary">{b.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-text-body">{b.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div {...reveal}>
            <LiveScoreboard />
          </motion.div>
        </div>
      </section>
    </>
  );
}
