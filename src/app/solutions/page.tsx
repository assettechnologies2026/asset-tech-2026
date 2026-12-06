import { buildMetadata } from "@/lib/seo";
import { solutions } from "@/data/solutions";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SolutionCard } from "@/components/solutions/SolutionCard";
import { ProcessSteps } from "@/components/solutions/ProcessSteps";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata = buildMetadata({
  title: "Business IT Solutions",
  description: "IT hardware infrastructure, software, storage, network security, cloud and data centre, consulting, system integration and deployment from Asset Technologies.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <Breadcrumbs crumbs={[{ name: "Solutions", path: "/solutions" }]} />
      <section className="py-14 text-center">
        <h1 className="mx-auto max-w-4xl text-[clamp(34px,5.5vw,64px)]">Complete IT Solutions <span className="gradient-text">for Modern Businesses.</span></h1>
      </section>
      <div className="grid gap-4">
        {solutions.map((s) => <SolutionCard key={s.slug} s={s} />)}
      </div>
      <ProcessSteps />
      <CtaBanner title="Looking for a Technology Partner for Your Business?" label="Discuss Your Requirements" />
    </div>
  );
}
