import Link from "next/link";
import { solutions } from "@/data/solutions";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";

export function SolutionsPreview() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Business solutions" text="Technology planned around how your business works." />
        <div className="mb-8"><LinkButton href="/solutions" variant="outline" small>All solutions</LinkButton></div>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {solutions.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 4) * 0.05}>
            <Link href={`/solutions/${s.slug}`} className="tile tile-hover flex h-full flex-col p-6">
              <span className="mb-8 grid h-11 w-11 place-items-center rounded-xl bg-sf text-royal"><Icon name={s.icon} size={22} /></span>
              <h3 className="text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-mu">{s.summary}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
