"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import BrandLogo from "@/components/ui/BrandLogo";
import SocialLinks from "@/components/ui/SocialLinks";
import { BRAND_NAME } from "@/lib/brand";
import { whatsappLink } from "@/lib/contact";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/software", label: "Software" },
  { href: "/range", label: "How it works" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 80], ["rgba(4,4,6,0)", "rgba(4,4,6,0.78)"]);

  return (
    <motion.nav
      style={{ backgroundColor }}
      className="fixed left-0 top-0 z-50 w-full border-b border-brand-neon/10 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-text-body transition hover:text-brand-text-primary"
              >
                {link.label}
                {active && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-1 h-[2px] bg-brand-neon shadow-[0_0_10px_#ff3d7f]" />
                )}
                <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-brand-neon transition group-hover:scale-x-100" />
              </Link>
            );
          })}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <SocialLinks variant="navbar" />
          <Link
            href="/contact?intent=demo"
            className="bg-gradient-to-r from-brand-crimson to-brand-neon px-5 py-2.5 font-heading text-sm font-semibold text-brand-text-primary shadow-[0_0_20px_rgba(255,61,127,0.35)] transition hover:shadow-[0_0_30px_rgba(255,61,127,0.6)]"
          >
            Book a Demo
          </Link>
          <Link
            href={whatsappLink(`Hi, I'm interested in ${BRAND_NAME} systems`)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 place-items-center border border-[#25D366]/60 text-[#25D366] transition hover:bg-[#25D366]/10"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={20} />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center border border-brand-border text-brand-text-primary xl:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-x-0 top-20 z-50 h-[calc(100svh-5rem)] overflow-y-auto bg-brand-bg px-6 py-8 xl:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 border-b border-white/5 pb-4 font-heading text-3xl font-semibold ${
                      pathname === link.href ? "text-brand-neon" : "text-brand-text-primary"
                    }`}
                  >
                    <span className="font-mono text-xs text-brand-text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 border-t border-brand-border pt-6">
                <p className="font-body text-xs uppercase tracking-[0.16em] text-brand-text-muted">Follow us</p>
                <SocialLinks variant="navbar" className="mt-3" />
              </div>
              <Link
                href="/contact?intent=demo"
                onClick={() => setOpen(false)}
                className="mt-3 bg-gradient-to-r from-brand-crimson to-brand-neon px-5 py-4 text-center font-heading font-semibold text-brand-text-primary shadow-[0_0_28px_rgba(255,61,127,0.4)]"
              >
                Book a Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
