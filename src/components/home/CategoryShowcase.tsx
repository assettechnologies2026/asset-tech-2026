import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productCategories } from "@/data/products";
import { Icon } from "@/components/ui/Icon";
import { MediaPanel } from "@/components/ui/MediaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CategoryShowcase() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-20">
      <SectionHeading title="Product categories" text="Everything your business runs on." />
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {productCategories.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 3) * 0.06}>
            <Link href={`/products/${c.slug}`} className="tile tile-hover group flex h-full flex-col p-5">
              <MediaPanel src={c.image} alt={`${c.name} category`} icon={c.icon} />
              <div className="mt-5 flex items-center gap-2 text-royal"><Icon name={c.icon} size={18} /><span className="text-sm font-semibold">{c.items.length} product types</span></div>
              <h3 className="mt-1 text-xl">{c.name}</h3>
              <p className="mt-2 text-[15px] text-mu">{c.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-royal">
                Explore <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
