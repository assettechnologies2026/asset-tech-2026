"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";   // named import
import { cn } from "@/lib/utils";
import type { IconName } from "@/types";

interface Item { name: string; description: string; categorySlug: string; categoryName: string; icon: IconName }
interface Cat { slug: string; name: string; count: number }

export function ProductCatalogue({
  items, categories, showFilters = true,
}: { items: Item[]; categories: Cat[]; showFilters?: boolean }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (cat === "all" || i.categorySlug === cat) &&
        (!q || `${i.name} ${i.description} ${i.categoryName}`.toLowerCase().includes(q)),
    );
  }, [items, query, cat]);

  return (
    <div className={cn("grid gap-6", showFilters && "lg:grid-cols-[230px_1fr]")}>
      {showFilters && (
        <aside aria-label="Product categories" className="lg:sticky lg:top-24 lg:self-start">
          <div role="group" aria-label="Filter by category" className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {[{ slug: "all", name: "All categories", count: items.length }, ...categories].map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={cat === c.slug}
                onClick={() => setCat(c.slug)}
                className={cn(
                  "flex items-center justify-between gap-3 whitespace-nowrap rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition",
                  cat === c.slug ? "bg-ink text-bg" : "text-mu hover:bg-tile hover:text-ink",
                )}
              >
                <span>{c.name}</span>
                <span className="text-xs opacity-70">{c.count}</span>
              </button>
            ))}
          </div>
          {cat !== "all" && (
            <Link href={`/products/${cat}`} className="mt-3 hidden px-4 text-sm font-semibold text-royal hover:underline lg:block">
              Open category page
            </Link>
          )}
        </aside>
      )}

      <div>
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mu" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, e.g. switches, NAS, monitors"
            className="field pl-11"
          />
        </label>
        <p className="mt-3 text-sm text-mu" role="status" aria-live="polite">
          {results.length} {results.length === 1 ? "result" : "results"}
        </p>
        {results.length > 0 ? (
          <div className="mt-3 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((i) => (
              <ProductCard key={`${i.categorySlug}-${i.name}`} {...i} />
            ))}
          </div>
        ) : (
          <div className="tile mt-3 p-8 text-center">
            <p className="font-semibold">No matches for “{query}”.</p>
            <p className="mt-1 text-sm text-mu">Try another term, or <Link href="/request-quote" className="font-semibold text-royal underline">tell us what you need</Link>.</p>
          </div>
        )}
      </div>
    </div>
  );
}
