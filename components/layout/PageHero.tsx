import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function PageHero({ eyebrow, title, description, className, children }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-brand-border pt-20", className)}>
      <div className="neon-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-brand-crimson/25 blur-[140px]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 h-24 animate-[scan_7s_linear_infinite] bg-gradient-to-b from-transparent via-brand-neon/10 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {eyebrow && (
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-brand-neon">
            <span className="text-brand-text-muted">{"// "}</span>
            {eyebrow}
          </p>
        )}
        <h1 className="neon-text mt-5 max-w-4xl font-heading text-[clamp(2.4rem,6vw,4.75rem)] font-bold leading-[1.02]">{title}</h1>
        {description && <p className="mt-6 max-w-2xl text-lg leading-8">{description}</p>}
        {children}
      </div>
    </section>
  );
}
