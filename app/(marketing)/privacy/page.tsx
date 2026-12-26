import Link from "next/link";
import { buildStaticPageMetadata } from "@/lib/seo-config";
import { contactEmail } from "@/lib/contact";

export const metadata = buildStaticPageMetadata("/privacy");

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <>
        TECH AIM is a trading name of JAC Shooting Solutions (Pty) Ltd (registration number 2024/158116/07), South Africa. We are the
        responsible party for personal information collected through this website, as defined in the Protection of Personal Information
        Act, 2013 (POPIA).
      </>
    ),
  },
  {
    title: "What we collect",
    body: (
      <>
        Only what you send us: your name, email address, and optionally your phone number, company, club or range, and the content of your
        message when you use the contact or support forms, email us, or message us on WhatsApp. We do not use advertising trackers on this
        website. We count visits with Vercel Web Analytics, which uses no cookies and gives us only totals (such as pages viewed, country and
        device type), not who you are.
      </>
    ),
  },
  {
    title: "Why we use it",
    body: (
      <>
        To answer your enquiry, prepare quotations, arrange demonstrations and provide support. We do not sell your information and we do not
        add you to marketing lists without your consent.
      </>
    ),
  },
  {
    title: "Who processes it for us",
    body: (
      <>
        The website is hosted by Vercel, and form messages are delivered to our mailbox by Resend, an email delivery service. Our mailbox is
        provided by Google. These providers may store information on servers outside South Africa, under their own data-protection terms. If
        you contact us on WhatsApp, WhatsApp&apos;s own privacy terms also apply.
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: <>We keep enquiry correspondence for as long as needed to deal with your request and any resulting business, and as required by law.</>,
  },
  {
    title: "Your rights",
    body: (
      <>
        You may ask what personal information we hold about you, and ask us to correct or delete it, or object to its use, by emailing{" "}
        <a className="underline" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
        . If you are not satisfied with our response, you may complain to the Information Regulator (South Africa) at{" "}
        <a className="underline" href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
          inforegulator.org.za
        </a>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-brand-bg pt-20">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-brand-crimson">Legal</p>
        <h1 className="mt-5 font-heading text-4xl font-bold text-brand-text-primary md:text-5xl">Privacy Notice</h1>
        <p className="mt-4 text-sm text-brand-text-muted">Last updated 17 December 2026</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-heading text-xl font-bold text-brand-text-primary">{s.title}</h2>
              <p className="mt-3 leading-7">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm">
          Questions? <Link className="underline" href="/contact">Contact us</Link>.
        </p>
      </section>
    </main>
  );
}
