import Link from "next/link";
import { BRAND_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  /** kept for compatibility; the logo artwork always includes the wordmark */
  showWordmark?: boolean;
  iconSize?: number;
};

/** Full logo with tagline, for dark backgrounds (footer). */
export function BrandWordmark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/branding/logos/techaim-logo-dark.svg"
      alt={`${BRAND_NAME} – We aim to please`}
      className={cn("h-12 w-auto drop-shadow-[0_0_14px_rgba(255,61,127,0.25)] lg:h-14", className)}
    />
  );
}

/** Navbar logo: red target mark + white wordmark, crisp at any size. */
export default function BrandLogo({ className }: BrandLogoProps) {
  return (
    <Link href="/" className={cn("group flex items-center", className)} aria-label={`${BRAND_NAME} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/branding/logos/techaim-logo-nav.svg"
        alt={BRAND_NAME}
        width={150}
        height={41}
        className="h-10 w-auto transition duration-300 [filter:drop-shadow(0_0_10px_rgba(255,61,127,0.35))] group-hover:[filter:drop-shadow(0_0_16px_rgba(255,61,127,0.7))] lg:h-11"
      />
    </Link>
  );
}
