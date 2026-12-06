import { buildMetadata } from "@/lib/seo";
import { company, clients } from "@/data/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Strengths } from "@/components/home/Strengths";
import { Partners } from "@/components/home/Partners";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

export const metadata = buildMetadata({
  title: "About Us",
  description: "Asset Technologies is an IT solutions provider supplying hardware, software, peripherals and services, with a personalized approach to every project.",
  path: "/about",
});

const pillars = [
  { icon: "cpu", title: "Technical expertise", text: "Deep domain knowledge across IT solutions, kept current with industry advances." },
  { icon: "code", title: "Customized solutions", text: "A personalized approach that matches technology to each business’s needs." },
  { icon: "network", title: "Strategic partnerships", text: "Vendor relationships that broaden the range of products and services we offer." },
  { icon: "headset", title: "Customer-centric approach", text: "Open communication and collaboration, from consultation through support." },
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <Breadcrumbs crumbs={[{ name: "About Us", path: "/about" }]} />
      <section className="py-14 text-center">
        <h1 className="mx-auto max-w-3xl text-[clamp(34px,5.5vw,64px)]">Technology that <span className="gradient-text">transforms businesses.</span></h1>
      </section>

      <div className="grid gap-3.5 lg:grid-cols-12">
        <section className="tile p-8 lg:col-span-7">
          <h2 className="text-2xl">About {company.name}</h2>
          <p className="mt-4 text-lg text-mu">{company.description}</p>
        </section>
        <section className="tile tile-dark p-8 lg:col-span-5">
          <h2 className="text-2xl">Our expertise</h2>
          <p className="mt-4">Technical expertise, customized solutions and strategic partnerships, delivered with a customer-centric approach.</p>
        </section>
      </div>

      <section className="pt-20">
        <SectionHeading title="How we work" />
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="tile tile-hover h-full p-6">
                <span className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-sf text-royal"><Icon name={p.icon} size={24} /></span>
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-mu">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Strengths />
      <Partners />

      {clients.length > 0 && (
        <section className="pt-20">
          <SectionHeading title="Our clients" />
          <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {clients.map((c) => (
              <li key={c.name} className="tile grid h-24 place-items-center p-4">
                <Image src={c.logo} alt={c.name} width={140} height={48} className="max-h-10 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </section>
      )}
      <CtaBanner title="Looking for a Technology Partner for Your Business?" label="Talk to Our Team" href="/contact" />
    </div>
  );
}
