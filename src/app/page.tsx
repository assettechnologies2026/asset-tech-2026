import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { BentoGrid } from "@/components/home/BentoGrid";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { WhyChoose } from "@/components/home/WhyChoose";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { Partners } from "@/components/home/Partners";
import { Strengths } from "@/components/home/Strengths";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { LogoCarousel } from "@/components/home/LogoCarousel";

export const metadata = buildMetadata({
  title: "Enterprise IT Hardware, Networking & Business Solutions",
  description: "Asset Technologies supplies enterprise hardware, networking, storage and IT accessories, with solutions that help businesses grow. Based in Mumbai.",
  path: "/",
});
// The root layout title template would double the brand name here; use the absolute form.
metadata.title = { absolute: "Asset Technologies | Enterprise IT Hardware, Networking & Business Solutions" };

export default function HomePage() {
  return (
    <>
      <Hero />
      <BentoGrid />
      {/* Carousel 1 */}
      <LogoCarousel
  eyebrow="Trusted by"
  title="Clients & Partners"
  folder="logo/Clients"
  count={21}
  speed={0.25}
  gap={14}
/>

<LogoCarousel
  eyebrow="Authorised reseller"
  title="Brands Associated With"
  folder="logo/Brands Associated"
  count={36}
  speed={0.25}
  gap={14}
  reverse
/>
      <CategoryShowcase />
      <WhyChoose />
      <SolutionsPreview />
      <Partners />
      <Strengths heading="Company strengths" />
      <CtaBanner />
    </>
  );
}
