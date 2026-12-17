import Link from "next/link";
import { buildStaticPageMetadata } from "@/lib/seo-config";
import ConversionStrip from "@/components/layout/ConversionStrip";
import PageHero from "@/components/layout/PageHero";
import { contactEmail } from "@/lib/contact";

export const metadata = buildStaticPageMetadata("/downloads");

export default function DownloadsPage() {
  return (
    <main className="bg-brand-bg">
      <PageHero
        eyebrow="Documentation"
        title="Documents on Request"
        description="Datasheets, installation guides and manuals are being prepared. We send them directly on request."
      />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="border border-brand-border bg-brand-panel p-8">
          <h2 className="font-heading text-xl font-semibold text-brand-text-primary">Need a datasheet or manual?</h2>
          <p className="mt-3 text-brand-text-muted">
            Tell us which product you are interested in and what you need. We will send the latest information by email.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/contact" className="bg-brand-crimson px-5 py-3 font-semibold text-brand-text-primary">
              Request Documents
            </Link>
            <a href={`mailto:${contactEmail}`} className="border border-brand-border px-5 py-3 font-semibold text-brand-text-primary">
              {contactEmail}
            </a>
          </div>
        </div>
      </section>
      <ConversionStrip title="Need technical assistance?" description="Contact our engineering team for installation support and custom documentation." />
    </main>
  );
}
