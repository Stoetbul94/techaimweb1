import Link from "next/link";
import { Cable, CheckCircle2, FileText, Laptop, MonitorSmartphone, Target } from "lucide-react";
import { buildStaticPageMetadata } from "@/lib/seo-config";
import ConversionStrip from "@/components/layout/ConversionStrip";
import PageHero from "@/components/layout/PageHero";
import Flow from "@/components/range/Flow";
import RangeIllustration from "@/components/range/RangeIllustration";

export const metadata = buildStaticPageMetadata("/range");

const oneLane = [
  { icon: Target, title: "The shot hits the target", text: "The electronic target feels where the shot landed, like a very clever piece of paper." },
  { icon: Cable, title: "A cable carries it", text: "A USB cable sends the spot where the shot landed to the computer next to the lane." },
  { icon: Laptop, title: "The computer scores it", text: "Tech Aim works out the score and shows the shot on screen straight away." },
  { icon: FileText, title: "You keep the result", text: "At the end you get a report you can save as a PDF, print or share." },
];

const wholeRange = [
  { title: "The targets", text: "Every lane has its own electronic target. Each one notices exactly where every shot lands." },
  { title: "The line controller collects", text: "A control box called a PLC links up to 6 targets with cables and gathers all their shots in one place." },
  { title: "The range laptop controls", text: "The Range Management System for Windows runs the whole match: names, start and stop, results and incidents." },
  { title: "The supporter screen shows", text: "Everyone's scores appear on one page on a big screen, so supporters and coaches can follow live." },
];

const rangeJobs = [
  "Put every shooter's name on their lane",
  "Start and stop the match for all lanes at once",
  "See every lane's results in one place",
  "Show a live leaderboard on a big screen for spectators",
  "Record range incidents for the jury",
];

const needsToday = [
  "A Tech Aim electronic target",
  "A Windows 10 or 11 computer (64-bit) for the lane",
  "One free USB port",
  "A screen the shooter can see",
  "No internet connection and no account",
];

const faq = [
  { q: "Do I need internet?", a: "No. Tech Aim works offline. Nothing is sent to the cloud." },
  { q: "Can one computer run several lanes?", a: "Not today. Each lane has its own computer. The Range Management System, in development, will let one laptop control the whole range." },
  { q: "What is a PLC?", a: "A PLC is a small, tough industrial computer. In a Tech Aim range it is the line controller: it links up to 6 targets and passes all their shots to the range laptop." },
  { q: "Can I try the software first?", a: "Yes. Demo mode runs with simulated shots and no target, so you can see exactly how it works." },
  { q: "How do I plan my range?", a: "Tell us how many lanes you have and which distances you shoot. We will tell you what you need." },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-brand-neon">
      <span className="text-brand-text-muted">{"// "}</span>
      {children}
    </p>
  );
}

function Badge({ children, tone = "neon" }: { children: React.ReactNode; tone?: "neon" | "green" }) {
  const cls = tone === "green" ? "border-[#25D366]/60 text-[#25D366]" : "border-brand-neon/60 text-brand-neon";
  return <span className={`inline-block rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${cls}`}>{children}</span>;
}

export default function RangePage() {
  return (
    <main className="bg-brand-bg">
      <PageHero
        eyebrow="How it works"
        title="How a Tech Aim range works"
        description="Explained simply: what happens when you shoot, what one lane needs, and how all the targets connect into one range with a big screen for supporters."
      />

      {/* Video */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6 lg:px-8">
        <Eyebrow>Watch</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">How it works in 30 seconds</h2>
        <div className="glass mt-8 overflow-hidden p-2">
          <video
            className="h-auto w-full rounded"
            src="/video/how-a-tech-aim-range-works.mp4"
            poster="/video/how-a-tech-aim-range-works-poster.webp"
            width={1920}
            height={1080}
            controls
            muted
            playsInline
            preload="none"
          >
            Your browser cannot play this video.
          </video>
        </div>
      </section>

      {/* One lane */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Eyebrow>One lane</Eyebrow>
          <Badge tone="green">Available now</Badge>
        </div>
        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">From shot to score in four steps</h2>
        <p className="mt-4 max-w-2xl leading-7">Every lane works on its own: one target, one cable, one computer. That is all.</p>
        <div className="mt-10">
          <Flow steps={oneLane} />
        </div>
      </section>

      {/* Whole range */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Eyebrow>A whole range</Eyebrow>
          <Badge>In development</Badge>
        </div>
        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">Connecting all the targets together</h2>
        <p className="mt-4 max-w-2xl leading-7">
          Think of a classroom. Each target is a pupil writing down answers. The <strong className="text-brand-text-primary">line controller</strong> is the class
          captain who collects everyone&apos;s answers. The <strong className="text-brand-text-primary">range laptop</strong> is the teacher who runs the lesson. And
          the <strong className="text-brand-text-primary">supporter screen</strong> is the scoreboard on the wall that everyone can see.
        </p>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <RangeIllustration />
          <ol className="space-y-4">
            {wholeRange.map((w, i) => (
              <li key={w.title} className="glass glow-hover p-6">
                <span className="font-mono text-sm text-brand-neon">0{i + 1}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-brand-text-primary">{w.title}</h3>
                <p className="mt-2 text-sm leading-6">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 glass p-6 md:p-8">
          <h3 className="font-heading text-xl font-bold text-brand-text-primary">What the range officer can do from one laptop</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {rangeJobs.map((j) => (
              <li key={j} className="flex items-start gap-3 text-sm leading-6">
                <CheckCircle2 className="mt-0.5 shrink-0 text-brand-neon" size={18} />
                {j}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-text-muted">Range Management System for Windows · in development · ask us to be told when it is ready</p>
        </div>
      </section>

      {/* What you need */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Eyebrow>Checklist</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-brand-text-primary md:text-4xl">What each lane needs</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <ul className="glass space-y-3 p-6 md:p-8">
            {needsToday.map((n) => (
              <li key={n} className="flex items-start gap-3 leading-7">
                <CheckCircle2 className="mt-1 shrink-0 text-brand-neon" size={18} />
                {n}
              </li>
            ))}
          </ul>
          <div className="glass flex flex-col justify-center p-6 md:p-8">
            <MonitorSmartphone className="text-brand-neon" size={30} />
            <h3 className="mt-4 font-heading text-xl font-bold text-brand-text-primary">Planning a new range?</h3>
            <p className="mt-2 leading-7">Tell us how many lanes and which distances (10 m or 50 m). We will put together exactly what you need.</p>
            <Link href="/contact?intent=quote" className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.2em] text-brand-neon underline-offset-4 hover:underline">
              Ask us to plan your range →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Eyebrow>Questions</Eyebrow>
        <div className="mt-6 space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="glass group p-5">
              <summary className="cursor-pointer list-none font-heading text-lg font-bold text-brand-text-primary">
                {f.q}
                <span className="float-right text-brand-neon transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-7">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ConversionStrip title="Plan your Tech Aim range" />
    </main>
  );
}
