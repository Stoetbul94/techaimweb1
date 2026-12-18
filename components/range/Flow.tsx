import type { LucideIcon } from "lucide-react";
import { ChevronDown, ChevronRight } from "lucide-react";

export type FlowStep = { icon: LucideIcon; title: string; text: string };

/** A simple left-to-right (top-to-bottom on phones) picture story. */
export default function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
            <div className="glass glow-hover flex w-full flex-1 flex-col items-center p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-brand-neon/50 bg-brand-neon/10 shadow-[0_0_24px_rgba(255,61,127,0.25)]">
                <Icon className="text-brand-neon" size={30} strokeWidth={1.6} />
              </div>
              <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-text-muted">Step {i + 1}</span>
              <h3 className="mt-1 font-heading text-lg font-bold text-brand-text-primary">{s.title}</h3>
              <p className="mt-2 text-sm leading-6">{s.text}</p>
            </div>
            {i < steps.length - 1 ? (
              <>
                <ChevronDown className="text-brand-neon lg:hidden" aria-hidden="true" />
                <ChevronRight className="hidden shrink-0 text-brand-neon lg:block" aria-hidden="true" />
              </>
            ) : (
              <span className="hidden w-6 shrink-0 lg:block" aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
