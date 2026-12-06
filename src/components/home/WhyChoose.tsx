import { whyChoose } from "@/data/company";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const spans = ["lg:col-span-7 tile-dark", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-20">
      <SectionHeading title="Why Asset Technologies?" />
      <div className="grid gap-3.5 lg:grid-cols-12">
        {whyChoose.map((w, i) => (
          <Reveal key={w.title} delay={(i % 2) * 0.06} className={cn("tile tile-hover p-7 lg:min-h-[240px]", spans[i])}>
            <span className={cn("mb-10 grid h-14 w-14 place-items-center rounded-2xl", i === 0 ? "bg-white/15 text-white" : "bg-sf text-royal")}>
              <Icon name={w.icon} size={28} />
            </span>
            <h3 className="text-xl">{w.title}</h3>
            <p className={cn("mt-2 text-[15px]", i !== 0 && "text-mu")}>{w.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
