import ConversionStrip from "@/components/layout/ConversionStrip";
import { buildStaticPageMetadata } from "@/lib/seo-config";
import FeaturedMatch50Video from "@/components/sections/FeaturedMatch50Video";
import ScrollStory from "@/components/home/ScrollStory";
import HomeSections from "@/components/home/HomeSections";

export const metadata = buildStaticPageMetadata("");

export default function HomePage() {
  return (
    <main>
      <h1 className="sr-only">Tech Aim electronic shooting targets for clubs in South Africa</h1>
      <ScrollStory />
      <HomeSections />
      <FeaturedMatch50Video />
      <ConversionStrip />
    </main>
  );
}
