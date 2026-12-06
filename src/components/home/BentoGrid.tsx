import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { IconName } from "@/types";

const tiles: { title: string; text: string; icon: IconName; href: string; span: string; dark?: boolean }[] = [
  { title: "Hardware Infrastructure", text: "Servers, workstations, laptops and networking.", icon: "laptop", href: "/solutions/it-infrastructure", span: "lg:col-span-5", dark: true },
  { title: "Storage", text: "Tape and disk backup, NAS and SAN.", icon: "database", href: "/solutions/storage-solutions", span: "lg:col-span-3" },
  { title: "Software Services", text: "OS, productivity, CRM, ERP and custom software.", icon: "code", href: "/solutions/software-solutions", span: "lg:col-span-4" },
  { title: "Cloud & Data Centre", text: "Infrastructure that scales with your business.", icon: "cloud", href: "/solutions/cloud-data-centre", span: "lg:col-span-4" },
  { title: "Network & Security", text: "Design, implementation and cybersecurity.", icon: "shield", href: "/solutions/network-security", span: "lg:col-span-8" },
];

export function BentoGrid() {
  return (
    <section aria-label="IT infrastructure overview" className="mx-auto max-w-[1200px] px-5">
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
        {tiles.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.06} className={cn("sm:col-span-1", t.span)}>
            <Link href={t.href} className={cn("tile tile-hover group flex h-full min-h-[220px] flex-col justify-between p-7", t.dark && "tile-dark")}>
              <span className={cn("grid h-14 w-14 place-items-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-105", t.dark ? "bg-white/15 text-white" : "bg-sf text-royal")}>
                <Icon name={t.icon} size={28} />
              </span>
              <div>
                <h2 className="text-xl">{t.title}</h2>
                <p className={cn("mt-2 text-[15px]", t.dark ? "" : "text-mu")}>{t.text}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
