import { processSteps } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps() {
  return (
    <section className="pt-20">
      <SectionHeading title="Our approach" text="Five steps from first conversation to ongoing support." />
      <ol className="grid gap-3 md:grid-cols-5">
        {processSteps.map((s, i) => (
          <li key={s}>
            <Reveal delay={i * 0.07} className="tile h-full p-5">
              <span className="mb-8 block text-3xl font-extrabold text-royal">0{i + 1}</span>
              <h3 className="text-base">{s}</h3>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
