import Image from "next/image";
import Link from "next/link";
import { buildStaticPageMetadata } from "@/lib/seo-config";
import ConversionStrip from "@/components/layout/ConversionStrip";
import PageHero from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";

export const metadata = buildStaticPageMetadata("/software");

const steps = [
  { n: "01", title: "The shot hits the target", text: "The electronic target measures where the shot landed." },
  { n: "02", title: "Sent to the computer", text: "The position goes to the PC through the target's USB connection." },
  { n: "03", title: "Scored on screen", text: "Tech Aim scores the shot and shows it on the target face straight away." },
  { n: "04", title: "Report at the end", text: "The session becomes a report you can export as a PDF to file, print or share." },
];

const tour = [
  {
    img: "/images/software/athlete-window.webp",
    w: 1235,
    h: 777,
    title: "Choose your event",
    text: "The athlete enters their name, picks 10 m Air Rifle, 10 m Air Pistol, 50 m Prone or 50 m 3 Positions, then a match, a final, open practice or a Training Lab programme.",
    caption: "Athlete screen · tablet version, in development",
  },
  {
    img: "/images/software/every-shot.webp",
    w: 1235,
    h: 654,
    title: "See every shot, straight away",
    text: "Each shot appears on the target face with its value, direction from the centre and time taken, next to the running total and series scores.",
  },
  {
    img: "/images/software/whole-match.webp",
    w: 582,
    h: 965,
    title: "The whole match on one list",
    text: "Every shot with its score and time, the total, inner tens and the series totals. Sighters never count towards the result.",
  },
  {
    img: "/images/software/group.webp",
    w: 1149,
    h: 965,
    title: "See your group",
    text: "The group view shows how closely the shots sit together and where the centre of the group is.",
  },
  {
    img: "/images/software/summary-report.webp",
    w: 1235,
    h: 443,
    title: "Match summary and PDF reports",
    text: "Match and final results, Training Lab summaries and a coach report, with the athlete's name and session details. Export as PDF.",
  },
];

const events = [
  { name: "10 m Air Rifle", match: true, final: true },
  { name: "10 m Air Pistol", match: true, final: true },
  { name: "50 m Rifle Prone", match: true, final: false },
  { name: "50 m Rifle 3 Positions", match: true, final: true },
];

const lab = [
  { title: "Technical Blocks", text: "Short blocks focused on one thing, such as hold or trigger. Scores can be hidden so attention stays on the process." },
  { title: "Call & Diagnose", text: "The athlete calls where the shot went before seeing it. Tech Aim shows the call next to the actual shot." },
  { title: "Position Transition", text: "For 50 m 3 Positions. Measures how long each position takes to build and how the first shots behave." },
  { title: "Wind Map", text: "For 50 m rifle. The athlete notes the wind while shooting, and each shot keeps the wind noted when it was fired." },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-brand-neon">
      <span className="text-brand-text-muted">{"// "}</span>
      {children}
    </p>
  );
}

function Shot({ src, w, h, alt, caption }: { src: string; w: number; h: number; alt: string; caption?: string }) {
  return (
    <figure className={`glass mx-auto overflow-hidden p-2 ${h > w * 0.8 ? "max-w-md" : ""}`}>
      <Image src={src} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded" />
      <figcaption className="px-2 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-muted">{caption ?? "Demo mode · simulated shots"}</figcaption>
    </figure>
  );
}

export default function SoftwarePage() {
  return (
    <main className="bg-brand-bg">
      <PageHero
        eyebrow="Tech Aim software"
        title="Every shot on screen. Scored instantly."
        description="Tech Aim is scoring and training software for rifle and pistol shooting. It shows every shot as it is fired, scores it automatically and turns each session into reports for the athlete and coach."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/contact?intent=demo">Book a Demo</Link>
          </Button>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-text-muted">Runs on Windows 10 and 11</span>
        </div>
      </PageHero>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">From shot to report in four steps</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="glass glow-hover p-6">
              <span className="font-mono text-sm text-brand-neon">{s.n}</span>
              <h3 className="mt-3 font-heading text-lg font-bold text-brand-text-primary">{s.title}</h3>
              <p className="mt-2 text-sm leading-6">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Picture tour */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <Eyebrow>Inside the software</Eyebrow>
        <div className="mt-8 space-y-16">
          {tour.map((t, i) => (
            <div key={t.title} className="grid items-center gap-8 lg:grid-cols-2">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <Shot src={t.img} w={t.w} h={t.h} alt={`Tech Aim software: ${t.title}`} caption={"caption" in t ? t.caption : undefined} />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-brand-text-primary md:text-3xl">{t.title}</h3>
                <p className="mt-4 max-w-xl leading-7">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Eyebrow>What you can shoot</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">Matches, finals and practice</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-brand-border font-mono text-[11px] uppercase tracking-[0.2em] text-brand-text-muted">
                <tr>
                  <th className="px-5 py-3 font-normal">Event</th>
                  <th className="px-5 py-3 font-normal">Match</th>
                  <th className="px-5 py-3 font-normal">Final</th>
                </tr>
              </thead>
              <tbody>
                {events.map((e) => (
                  <tr key={e.name} className="border-b border-brand-border/60 last:border-0">
                    <td className="px-5 py-4 text-brand-text-primary">{e.name}</td>
                    <td className="px-5 py-4">{e.match ? <span className="text-brand-neon">✓</span> : "–"}</td>
                    <td className="px-5 py-4">{e.final ? <span className="text-brand-neon">✓</span> : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-4">
            <div className="glass p-6">
              <h3 className="font-heading text-lg font-bold text-brand-text-primary">Open practice</h3>
              <p className="mt-2 text-sm leading-6">10, 20, 30 or 40 shots, or no limit.</p>
            </div>
            <div className="glass p-6">
              <h3 className="font-heading text-lg font-bold text-brand-text-primary">Decimal or whole rings</h3>
              <p className="mt-2 text-sm leading-6">
                Air rifle, 50 m prone and all finals score to one decimal place (for example 10.7). Air pistol and 50 m 3 Positions matches use whole rings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Training Lab */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Training Lab</Eyebrow>
            <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">Practice with structure</h2>
            <p className="mt-4 max-w-xl leading-7">
              Four programmes that give training a purpose and measure it. Group Pattern Insights describes the shape of the group, such as tight, wide or strung out vertically.
              Tech Aim reports what was measured; the athlete and coach decide why.
            </p>
            <div className="mt-8">
              <Shot src="/images/software/training-lab.webp" w={1235} h={633} alt="Tech Aim Training Lab programmes" />
            </div>
          </div>
          <div className="grid gap-4">
            {lab.map((l) => (
              <div key={l.title} className="glass glow-hover p-6">
                <h3 className="font-heading text-lg font-bold text-brand-text-primary">{l.title}</h3>
                <p className="mt-2 text-sm leading-6">{l.text}</p>
              </div>
            ))}
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-text-muted">Training results are never official competition results.</p>
          </div>
        </div>
      </section>

      {/* Live / Demo / Resume */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Eyebrow>Built for the range</Eyebrow>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="glass p-6">
            <h3 className="font-heading text-lg font-bold text-brand-text-primary">Live mode</h3>
            <p className="mt-2 text-sm leading-6">Shots come from the real electronic target. Live mode refuses simulated shots.</p>
          </div>
          <div className="glass p-6">
            <h3 className="font-heading text-lg font-bold text-brand-text-primary">Demo mode</h3>
            <p className="mt-2 text-sm leading-6">Try the software with simulated shots and no target. Demo results are never real results.</p>
          </div>
          <div className="glass p-6">
            <h3 className="font-heading text-lg font-bold text-brand-text-primary">Resume after an interruption</h3>
            <p className="mt-2 text-sm leading-6">
              Progress is saved during the session. After a power cut or restart, an interrupted session can normally be resumed. Range incidents can be recorded for the jury.
            </p>
          </div>
        </div>
      </section>

      {/* Tablet */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="inline-block rounded-full border border-brand-neon/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-neon">In development</span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary">Tech Aim on a tablet</h2>
            <p className="mt-4 leading-7">An Android tablet version is in development and not released yet. Register your interest and we will let you know when it is ready.</p>
            <Link href="/contact?intent=demo" className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.2em] text-brand-neon underline-offset-4 hover:underline">
              Register interest →
            </Link>
          </div>
          <Shot src="/images/software/tablet.webp" w={1235} h={777} alt="Tech Aim tablet version, in development" />
        </div>
      </section>

      <ConversionStrip title="See Tech Aim in action" />
    </main>
  );
}
