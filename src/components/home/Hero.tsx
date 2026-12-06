import { LinkButton } from "@/components/ui/LinkButton";
import { company } from "@/data/company";

export function Hero() {
  return (
    <section className="px-5 pb-12 pt-20 text-center sm:pt-24">
      <h1 className="mx-auto max-w-4xl text-[clamp(38px,6.2vw,76px)]">
        Powering Businesses with <span className="gradient-text">Smarter Technology.</span>
      </h1>
      <p className="mx-auto mb-8 mt-6 max-w-2xl text-lg text-mu">
        From enterprise hardware and computing infrastructure to networking, storage, and IT accessories, {company.name} delivers reliable technology solutions that help businesses grow.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <LinkButton href="/products">Explore Products</LinkButton>
        <LinkButton href="/request-quote" variant="outline">Request a Business Quote</LinkButton>
      </div>
    </section>
  );
}
