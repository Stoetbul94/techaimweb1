"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Lane = { lane: number; name: string; shots: number[] };

const names = ["Lane 1", "Lane 2", "Lane 3", "Lane 4", "Lane 5", "Lane 6"];

function randomShot(skill: number) {
  // demo values only: higher skill = tighter scores
  const v = 10.9 - Math.abs((Math.random() + Math.random() - 1) * (2.2 - skill));
  return Math.max(7, Math.round(v * 10) / 10);
}

const skills = [1.6, 1.3, 1.1, 1.4, 0.9, 1.2];

/** Demo leaderboard that fills up shot by shot while visible. */
export default function LiveScoreboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [lanes, setLanes] = useState<Lane[]>(names.map((n, i) => ({ lane: i + 1, name: n, shots: [] })));
  const [last, setLast] = useState<{ lane: number; value: number } | null>(null);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setLanes((prev) => {
        const i = Math.floor(Math.random() * prev.length);
        if (prev[i].shots.length >= 10) {
          return prev.map((l) => ({ ...l, shots: [] }));
        }
        const value = randomShot(skills[i]);
        setLast({ lane: prev[i].lane, value });
        return prev.map((l, j) => (j === i ? { ...l, shots: [...l.shots, value] } : l));
      });
    }, 700);
    return () => clearInterval(id);
  }, [inView]);

  const ranked = [...lanes]
    .map((l) => ({ ...l, total: Math.round(l.shots.reduce((a, b) => a + b, 0) * 10) / 10 }))
    .sort((a, b) => b.total - a.total);

  return (
    <div ref={ref} className="relative overflow-hidden border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-text-primary">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-crimson opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-crimson" />
          </span>
          Live results
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-brand-text-muted">Demo</span>
      </div>

      <ul className="mt-5 space-y-2">
        <AnimatePresence initial={false}>
          {ranked.map((l, idx) => (
            <motion.li
              key={l.lane}
              layout
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className={`grid grid-cols-[1.5rem_1fr_auto_auto] items-center gap-3 px-3 py-2.5 ${
                last?.lane === l.lane ? "bg-brand-crimson/15" : "bg-white/[0.02]"
              }`}
            >
              <span className="font-heading text-sm font-bold text-brand-text-muted">{idx + 1}</span>
              <span className="text-sm text-brand-text-primary">{l.name}</span>
              <span className="hidden gap-1 sm:flex">
                {Array.from({ length: 10 }).map((_, k) => (
                  <span key={k} className={`h-1.5 w-1.5 rounded-full ${k < l.shots.length ? "bg-brand-crimson" : "bg-white/10"}`} />
                ))}
              </span>
              <span className="w-14 text-right font-heading text-lg font-bold tabular-nums text-brand-text-primary">{l.total.toFixed(1)}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <AnimatePresence mode="popLayout">
        {last && (
          <motion.div
            key={`${last.lane}-${last.value}-${lanes.reduce((a, l) => a + l.shots.length, 0)}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 text-xs text-brand-text-muted"
          >
            Lane {last.lane} shot <span className="font-semibold text-brand-text-primary">{last.value.toFixed(1)}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
