/** Static page SEO copy — used with buildPageMetadata from lib/seo.ts */

import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export type StaticSeoEntry = {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
};

const PRODUCT_OG = "/images/products/ta10-pro/ta10-pro-front.webp";

export const staticSeoPages: StaticSeoEntry[] = [
  {
    path: "",
    title: "Precision Measurement & Performance Analytics",
    description:
      "Competition-grade electronic target systems, range software, and real-time shooting analytics for clubs, federations, and competitive athletes.",
    ogImage: PRODUCT_OG,
    ogImageWidth: 1024,
    ogImageHeight: 1536,
  },
  {
    path: "/products",
    title: "Electronic Target Systems",
    description:
      "Explore TechAim Match 10 and Match 50 electronic scoring systems for 10m and 50m rifle disciplines, for training and club competition.",
    ogImage: PRODUCT_OG,
    ogImageWidth: 1024,
    ogImageHeight: 1536,
  },
  {
    path: "/range",
    title: "How a Tech Aim Range Works",
    description:
      "How Tech Aim electronic scoring works, explained simply: one target, one cable, one computer per lane, and the Range Management System in development for whole ranges.",
  },
  {
    path: "/software",
    title: "Tech Aim Scoring Software",
    description:
      "Tech Aim shows every shot on screen as it is fired, scores it automatically and turns each session into PDF reports. 10 m air rifle and pistol, 50 m rifle, finals and Training Lab. Windows 10 and 11.",
  },
  {
    path: "/analytics",
    title: "Performance Analytics & Live Scoring",
    description:
      "Shot heatmaps, grouping analysis, trend tracking, and competition statistics — turn every shot into actionable performance data.",
  },
  {
    path: "/downloads",
    title: "Documents on Request",
    description:
      "Request datasheets, manuals and technical documents for TechAim electronic target systems.",
  },
  {
    path: "/developers",
    title: "Planned Developer API",
    description:
      "Planned developer API for integrating TechAim scoring and range data with your systems (in development).",
  },
  {
    path: "/support",
    title: "Support & Knowledge Base",
    description:
      "Technical support, FAQs and resources for TechAim range operators and club administrators.",
  },
  {
    path: "/about",
    title: "About TechAim",
    description:
      "TechAim develops electronic target systems and intelligent analytics platforms for competitive shooting environments worldwide.",
  },
  {
    path: "/news",
    title: "News & Industry Updates",
    description:
      "Electronic scoring news, range modernization insights, and updates from the TechAim electronic target platform.",
  },
  {
    path: "/privacy",
    title: "Privacy Notice",
    description: "How TECH AIM (JAC Shooting Solutions (Pty) Ltd) handles personal information under POPIA.",
  },
  {
    path: "/contact",
    title: "Contact & Demonstrations",
    description:
      "Book a demonstration, request a quotation, or speak with the TechAim engineering team about your range project.",
  },
];

export function getStaticSeo(path: string): StaticSeoEntry | undefined {
  const normalized = path === "/" ? "" : path;
  return staticSeoPages.find((p) => p.path === normalized);
}

export function buildStaticPageMetadata(path: string): Metadata {
  const entry = getStaticSeo(path);
  if (!entry) {
    throw new Error(`Missing SEO config for path: ${path}`);
  }
  return buildPageMetadata({
    title: entry.title,
    description: entry.description,
    path: entry.path,
    image: entry.ogImage,
    imageWidth: entry.ogImageWidth,
    imageHeight: entry.ogImageHeight,
  });
}
