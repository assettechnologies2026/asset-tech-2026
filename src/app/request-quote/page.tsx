import { buildMetadata } from "@/lib/seo";
import { categoryOptions } from "@/data/enquiry";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = buildMetadata({
  title: "Request a Quote",
  description: "Request a business quote from Asset Technologies for IT hardware, networking, storage and technology solutions. Share quantities and timelines for a tailored response.",
  path: "/request-quote",
});

type Props = { searchParams: Promise<{ category?: string; item?: string }> };

export default async function RequestQuotePage({ searchParams }: Props) {
  const sp = await searchParams;
  const defaultCategory = categoryOptions.find((o) => o.slug === sp.category)?.label ?? "";
  const defaultRequirement = (sp.item ?? "").slice(0, 300);

  return (
    <div className="mx-auto max-w-[900px] px-5">
      <Breadcrumbs crumbs={[{ name: "Request a Quote", path: "/request-quote" }]} />
      <section className="py-12">
        <h1 className="text-[clamp(34px,5.5vw,60px)]">Request a business quote</h1>
        <p className="mt-4 max-w-xl text-lg text-mu">Share quantities and timelines and we will respond with a tailored quote.</p>
      </section>
      <div className="tile p-7 sm:p-9">
        <EnquiryForm variant="quote" defaultCategory={defaultCategory} defaultRequirement={defaultRequirement} />
      </div>
    </div>
  );
}
