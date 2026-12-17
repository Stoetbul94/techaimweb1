import Link from "next/link";
import { whatsappLink } from "@/lib/contact";

interface ConversionStripProps {
  title?: string;
  description?: string;
}

export default function ConversionStrip({
  title = "Ready to transform your range?",
  description = "Book a demonstration, request a quotation, or speak directly with our engineering team.",
}: ConversionStripProps) {
  return (
    <section className="relative overflow-hidden border-t border-brand-border py-20">
      <div className="absolute left-1/2 top-1/2 h-[360px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-crimson/20 blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass p-8 text-center md:p-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-brand-neon">{"// "}Get started</p>
          <h2 className="neon-text mx-auto mt-4 max-w-3xl font-heading text-3xl font-bold md:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8">{description}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact?intent=demo"
              className="bg-gradient-to-r from-brand-crimson to-brand-neon px-8 py-3 shadow-[0_0_28px_rgba(255,61,127,0.4)] text-center font-heading text-sm font-semibold text-brand-text-primary"
            >
              Book Demonstration
            </Link>
            <Link
              href="/contact?intent=quote"
              className="border border-white/25 bg-white/[0.03] px-8 py-3 text-center font-heading text-sm font-semibold text-brand-text-primary backdrop-blur hover:border-white/60"
            >
              Request Quotation
            </Link>
            <Link
              href={whatsappLink("Hi, I'm interested in TECH AIM systems")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#25D366]/60 px-8 py-3 text-center font-heading text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/10"
            >
              WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
