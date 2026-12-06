import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Solution } from "@/types";
import { MediaPanel } from "@/components/ui/MediaPanel";
import { buttonClass } from "@/components/ui/LinkButton";
import { Reveal } from "@/components/ui/Reveal";

export function SolutionCard({ s }: { s: Solution }) {
  return (
    <Reveal>
      <article id={s.slug} className="tile group grid gap-6 p-5 md:grid-cols-2 md:p-6">
        <MediaPanel src={s.image} alt={`${s.title} illustration`} icon={s.icon} />
        <div className="flex flex-col py-2">
          <h2 className="text-2xl sm:text-3xl">{s.title}</h2>
          <p className="mt-3 text-mu">{s.description}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="mb-1.5 text-sm">Business benefits</h3>
              <ul className="space-y-1 text-sm text-mu">
                {s.benefits.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-1.5 text-sm">Use cases</h3>
              <ul className="space-y-1 text-sm text-mu">
                {s.useCases.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href={`/request-quote?category=solutions&item=${encodeURIComponent(s.title)}`}
              className={buttonClass("primary", true)}
            >
              Discuss Your Requirements
            </Link>
            <Link href={`/solutions/${s.slug}`} className={buttonClass("outline", true)}>
              Learn more <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}