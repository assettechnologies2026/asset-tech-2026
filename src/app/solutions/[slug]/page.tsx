import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL, company } from "@/data/company";
import { getSolution, solutions } from "@/data/solutions";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { MediaPanel } from "@/components/ui/MediaPanel";
import { LinkButton } from "@/components/ui/LinkButton";
import { ProcessSteps } from "@/components/solutions/ProcessSteps";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return buildMetadata({ title: s.title, description: s.summary, path: `/solutions/${s.slug}` });
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    url: `${SITE_URL}/solutions/${s.slug}`,
    provider: { "@type": "Organization", name: company.name, url: SITE_URL },
  };
  const others = solutions.filter((o) => o.slug !== s.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <Breadcrumbs crumbs={[{ name: "Solutions", path: "/solutions" }, { name: s.title, path: `/solutions/${s.slug}` }]} />
      <JsonLd data={service} />
      <section className="grid items-center gap-8 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-[clamp(32px,5vw,56px)]">{s.title}</h1>
          <p className="mb-6 mt-4 text-lg text-mu">{s.description}</p>
          <LinkButton href={`/request-quote?category=solutions&item=${encodeURIComponent(s.title)}`}>Discuss Your Requirements</LinkButton>
        </div>
        <MediaPanel src={s.image} alt={`${s.title} illustration`} icon={s.icon} />
      </section>

      <div className="grid gap-3.5 md:grid-cols-2">
        <section className="tile p-7">
          <h2 className="mb-4 text-2xl">Business benefits</h2>
          <ul className="space-y-3">{s.benefits.map((b) => (
            <li key={b} className="flex gap-3 text-mu"><Check size={18} className="mt-0.5 flex-none text-royal" aria-hidden="true" />{b}</li>
          ))}</ul>
        </section>
        <section className="tile p-7">
          <h2 className="mb-4 text-2xl">Use cases</h2>
          <ul className="space-y-3">{s.useCases.map((b) => (
            <li key={b} className="flex gap-3 text-mu"><Check size={18} className="mt-0.5 flex-none text-accent" aria-hidden="true" />{b}</li>
          ))}</ul>
        </section>
      </div>

      <ProcessSteps />

      <section className="pt-20">
        <h2 className="mb-5 text-2xl">Other solutions</h2>
        <ul className="flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}><Link href={`/solutions/${o.slug}`} className="inline-flex rounded-full border border-ln bg-tile px-4 py-2 text-sm font-semibold transition hover:border-royal">{o.title}</Link></li>
          ))}
        </ul>
      </section>
      <CtaBanner title="Looking for a Technology Partner for Your Business?" label="Discuss Your Requirements" />
    </div>
  );
}
