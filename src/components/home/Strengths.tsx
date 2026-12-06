import { strengths } from "@/data/company";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Strengths({ heading = "Our strengths" }: { heading?: string }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-20">
      <SectionHeading title={heading} />
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {strengths.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.05}>
            <div className="tile tile-hover h-full p-7">
              <span className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-sf text-royal"><Icon name={s.icon} size={24} /></span>
              <h3 className="text-lg">{s.title}</h3>
              <p className="mt-2 text-[15px] text-mu">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
