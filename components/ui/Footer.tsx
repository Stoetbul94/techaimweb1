import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BrandWordmark } from "@/components/ui/BrandLogo";
import SocialLinks from "@/components/ui/SocialLinks";
import { BRAND_NAME } from "@/lib/brand";
import { contactEmail, whatsappLink } from "@/lib/contact";
import { products } from "@/lib/products";

const company = [
  { href: "/about", label: "About" },
  { href: "/analytics", label: "Analytics" },
  { href: "/developers", label: "Developers / API" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy Notice" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-brand-neon/30 bg-brand-elevated shadow-[0_-1px_24px_rgba(255,61,127,0.15)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <BrandWordmark className="text-xl lg:text-2xl" />
            </Link>
            <p className="mt-4 text-sm text-brand-text-primary">
              Precision Measurement and Performance Analytics Platform for Shooting Sports
            </p>
            
            <h3 className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-neon">
              Follow us
            </h3>
            <SocialLinks variant="footer" />
          </div>
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-neon">Products</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              {products.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}`} className="transition hover:text-brand-crimson">
                  {product.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-neon">Company</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              {company.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-brand-crimson">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-neon">Contact</h3>
            <Link
              href={whatsappLink(`Hi, I'm interested in ${BRAND_NAME}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-brand-crimson px-5 py-3 font-heading text-sm font-semibold text-brand-text-primary"
            >
              <MessageCircle size={17} />
              WhatsApp
            </Link>
            <p className="mt-5 text-sm">{contactEmail}</p>
            <p className="mt-2 text-sm">South Africa</p>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-border pt-6 text-sm text-brand-text-muted/90 md:flex md:items-center md:justify-between">
          <p>Copyright 2026 {BRAND_NAME}. All rights reserved.</p>
          <p className="mt-3 text-brand-crimson md:mt-0">Electronic scoring for training and club competition</p>
        </div>
      </div>
    </footer>
  );
}
