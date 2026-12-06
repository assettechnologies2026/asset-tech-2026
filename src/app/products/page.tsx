import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { productCategories, allProductItems } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";

export const metadata = buildMetadata({
  title: "Products",
  description: "Browse business laptops, desktops, workstations, components, servers, storage, networking equipment and peripherals from Asset Technologies.",
  path: "/products",
});

export default function ProductsPage() {
  const cats = productCategories.map((c) => ({ slug: c.slug, name: c.name, count: c.items.length }));
  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <Breadcrumbs crumbs={[{ name: "Products", path: "/products" }]} />
      <section className="py-14 text-center">
        <h1 className="mx-auto max-w-3xl text-[clamp(34px,5.5vw,64px)]">Enterprise Hardware. <span className="gradient-text">Reliable Performance.</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-mu">Explore our range of IT hardware, components, peripherals, and enterprise computing solutions.</p>
      </section>

      <nav aria-label="Product category pages" className="mb-8 flex flex-wrap gap-2">
        {productCategories.map((c) => (
          <Link key={c.slug} href={`/products/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ln bg-tile px-4 py-2 text-sm font-semibold transition hover:border-royal">
            <Icon name={c.icon} size={16} className="text-royal" /> {c.shortName}
          </Link>
        ))}
      </nav>

      <ProductCatalogue items={allProductItems} categories={cats} />
      <p className="mt-6 text-sm text-mu">Brands, specifications and availability are shared on request. Entries are categories, not product listings.</p>

      <div className="mt-14 grid gap-3.5 md:grid-cols-2">
        <div className="tile p-8">
          <h2 className="text-2xl">Bulk procurement</h2>
          <p className="mb-5 mt-2 text-mu">Share quantities and timelines and we will respond with a tailored quote.</p>
          <LinkButton href="/request-quote" small>Request Bulk Quote</LinkButton>
        </div>
        <div className="tile tile-dark p-8">
          <h2 className="text-2xl">Custom hardware configuration</h2>
          <p className="mb-5 mt-2">Tell us the requirement and we will recommend a configuration.</p>
          <LinkButton href="/request-quote" variant="white" small>Configure with Us</LinkButton>
        </div>
      </div>
      <CtaBanner />
    </div>
  );
}
