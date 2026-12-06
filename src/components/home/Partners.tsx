import Image from "next/image";
import { partners } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/LinkButton";

export function Partners() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-20">
      <SectionHeading title="Brands & technology partners" />
      {partners.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-6">
          {partners.map((p) => (
            <li key={p.name} className="tile grid h-20 place-items-center p-4">
              <Image src={p.logo} alt={p.name} width={140} height={48} className="max-h-10 w-auto object-contain" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="tile flex flex-wrap items-center justify-between gap-4 p-7">
          <p className="max-w-xl text-mu">Brands, specifications and availability are shared on request. Tell us what you need and we’ll respond with options.</p>
          <LinkButton href="/request-quote" small>Request a quote</LinkButton>
        </div>
      )}
    </section>
  );
}
