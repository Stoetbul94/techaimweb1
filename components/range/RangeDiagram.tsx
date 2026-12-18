import { Laptop, Monitor, Target, Tv } from "lucide-react";

/** Simple drawing of a multi-lane range: each lane talks to one range laptop, which feeds a big screen. */
export default function RangeDiagram({ lanes = 5 }: { lanes?: number }) {
  const list = Array.from({ length: lanes }, (_, i) => i + 1);
  return (
    <div className="glass relative overflow-hidden p-5 md:p-8" role="img" aria-label="Several lanes, each with a target and a screen, all connected to one range laptop that shows results on a big screen">
      <div className="neon-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative">
        <div className="grid grid-cols-5 gap-2 md:gap-4">
          {list.map((n) => (
            <div key={n} className="flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-text-muted">Lane {n}</span>
              <div className="flex h-12 w-12 items-center justify-center rounded-md border border-brand-border bg-brand-bg/80 md:h-16 md:w-16">
                <Target className="text-brand-neon" size={26} strokeWidth={1.6} />
              </div>
              <div className="h-4 w-px bg-brand-neon/60" />
              <div className="flex h-10 w-12 items-center justify-center rounded-md border border-brand-border bg-brand-bg/80 md:h-12 md:w-16">
                <Monitor className="text-brand-text-primary" size={20} strokeWidth={1.6} />
              </div>
              <div className="h-6 w-px bg-brand-neon/60" />
            </div>
          ))}
        </div>
        <div className="mx-[10%] h-px bg-gradient-to-r from-brand-neon/20 via-brand-neon to-brand-neon/20" />
        <div className="mx-auto h-6 w-px bg-brand-neon/60" />
        <div className="flex items-center justify-center gap-3 md:gap-6">
          <div className="flex flex-col items-center rounded-lg border border-brand-neon/60 bg-brand-neon/10 px-4 py-3">
            <Laptop className="text-brand-neon" size={30} strokeWidth={1.6} />
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-text-primary">Range laptop</span>
          </div>
          <div className="h-px w-8 bg-brand-neon/60 md:w-16" />
          <div className="flex flex-col items-center rounded-lg border border-brand-border bg-brand-bg/80 px-4 py-3">
            <Tv className="text-brand-text-primary" size={30} strokeWidth={1.6} />
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-text-primary">Big screen</span>
          </div>
        </div>
      </div>
    </div>
  );
}
