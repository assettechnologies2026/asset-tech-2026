import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/data/company";
import { getCategory, productCategories } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { MediaPanel } from "@/components/ui/MediaPanel";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const dynamicParams = false;
export function generateStaticParams() {
  return productCategories.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return buildMetadata({ title: c.name, description: `${c.description} Request a quote from Asset Technologies.`, path: `/products/${c.slug}` });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();

  const items = c.items.map((i) => ({ ...i, categorySlug: c.slug, categoryName: c.name, icon: c.icon }));
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.name,
    url: `${SITE_URL}/products/${c.slug}`,
    mainEntity: { "@type": "ItemList", itemListElement: c.items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name })) },
  };

  return (
    <>
    
    <div className="mx-auto max-w-[1200px] px-5">
      <Breadcrumbs crumbs={[{ name: "Products", path: "/products" }, { name: c.name, path: `/products/${c.slug}` }]} />
      <JsonLd data={itemList} />
      <section className="grid items-center gap-8 py-12 md:grid-cols-2">
        <div>
          <h1 className="text-[clamp(32px,5vw,56px)]">{c.name}</h1>
          <p className="mt-4 text-lg text-mu">{c.description}</p>
        </div>
        <MediaPanel src={c.image} alt={`${c.name} overview`} icon={c.icon} />
      </section>
      <ProductCatalogue items={items} categories={[]} showFilters={false} />
      <CtaBanner title={`Need ${c.shortName.toLowerCase()} for your business?`} />
    </div>
    
    </>
    
  );
}
