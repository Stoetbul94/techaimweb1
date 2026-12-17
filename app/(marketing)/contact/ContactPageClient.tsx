"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import ConversionStrip from "@/components/layout/ConversionStrip";
import PageHero from "@/components/layout/PageHero";
import SocialLinks from "@/components/ui/SocialLinks";
import { submitContactForm } from "@/app/actions/contact";
import { contactEmail, whatsappLink } from "@/lib/contact";

const interests = ["Match 10", "Match 50", "Not sure yet"];
const simplify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]/g, "");
const field = "mt-2 w-full rounded-md border border-brand-border bg-brand-bg/70 px-4 py-3 text-base text-brand-text-primary outline-none transition focus:border-brand-neon";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent") ?? "";
  const product = searchParams.get("product") ?? "";
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(formData: FormData) {
    formData.set("intent", intent);
    if (product) formData.set("product", product);
    const result = await submitContactForm(formData);
    setStatus(result.success ? "success" : "error");
  }

  const intentLabel =
    intent === "demo" ? "Book a Demonstration" : intent === "quote" ? "Request a Quotation" : intent === "engineering" ? "Contact Engineering" : "Get In Touch";

  return (
    <>
      <PageHero eyebrow="Contact" title={intentLabel} description="Book a demo or ask for a quote. We reply within 1 business day." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <form action={handleSubmit} className="glass p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="text-sm text-brand-text-primary">
                Name
                <input className={field} name="name" autoComplete="name" required />
              </label>
              <label className="text-sm text-brand-text-primary">
                Email
                <input type="email" className={field} name="email" autoComplete="email" inputMode="email" required />
              </label>
              <label className="text-sm text-brand-text-primary md:col-span-2">
                Phone <span className="text-brand-text-muted">(optional)</span>
                <input type="tel" className={field} name="phone" autoComplete="tel" inputMode="tel" />
              </label>
              <label className="text-sm text-brand-text-primary md:col-span-2">
                Message
                <textarea className={`${field} min-h-28`} name="message" placeholder="Tell us about your club or range and what you need." required />
              </label>
            </div>
            <fieldset className="mt-6">
              <legend className="text-sm text-brand-text-primary">Interested in <span className="text-brand-text-muted">(optional)</span></legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <label key={interest} className="cursor-pointer">
                    <input type="radio" name="interest" value={interest} defaultChecked={product !== "" && simplify(product) === simplify(interest)} className="peer sr-only" />
                    <span className="block rounded-full border border-brand-border px-4 py-2 text-sm text-brand-text-body transition peer-checked:border-brand-neon peer-checked:bg-brand-neon/15 peer-checked:text-brand-text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-brand-neon">
                      {interest}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className="mt-8 w-full rounded-md bg-gradient-to-r from-brand-crimson to-brand-neon px-8 py-4 font-heading text-base font-semibold text-white shadow-[0_0_24px_rgba(255,61,127,0.35)] sm:w-auto">
              Send Message
            </button>
            <p className="mt-3 text-xs text-brand-text-muted">
              We use your details only to respond to your enquiry. See our <a className="underline" href="/privacy">Privacy Notice</a>.
            </p>
            {status === "success" && <p className="mt-4 text-sm text-brand-success">Message sent. We will respond within 1 business day.</p>}
            {status === "error" && (
              <p className="mt-4 text-sm text-brand-signal">
                Your message could not be sent. Please email us at{" "}
                <a className="underline" href={`mailto:${contactEmail}`}>{contactEmail}</a> or message us on{" "}
                <a className="underline" href={whatsappLink("Hi, I'm interested in TECH AIM")} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
              </p>
            )}
          </form>
          <div className="space-y-5">
            <a href={whatsappLink("Hi, I'm interested in TECH AIM")} target="_blank" rel="noopener noreferrer" className="block border border-[#25D366]/60 bg-brand-panel p-6">
              <MessageCircle className="text-[#25D366]" size={34} />
              <h2 className="mt-4 font-heading text-2xl font-bold text-brand-text-primary">Chat on WhatsApp</h2>
              <p className="mt-2">Get a response within 1 business day.</p>
            </a>
            <div className="glass p-6">
              <h2 className="font-heading text-2xl font-bold text-brand-text-primary">Follow us</h2>
              <p className="mt-2 text-sm">Product demos, range updates, and competition content.</p>
              <SocialLinks variant="contact" />
            </div>
            <div className="glass p-6">
              <Mail className="text-brand-crimson" />
              <p className="mt-3 text-brand-text-primary">{contactEmail}</p>
            </div>
            <div className="glass p-6">
              <MapPin className="text-brand-crimson" />
              <p className="mt-3 text-brand-text-primary">South Africa</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPageClient() {
  return (
    <main className="bg-brand-bg">
      <Suspense fallback={<p className="p-20 text-center">Loading...</p>}>
        <ContactFormInner />
      </Suspense>
      <ConversionStrip />
    </main>
  );
}
