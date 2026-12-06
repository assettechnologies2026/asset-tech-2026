import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/LinkButton";
import type { IconName } from "@/types";

export function ProductCard({
  name, description, categoryName, categorySlug, icon, image,
}: {
  name: string;
  description: string;
  categoryName: string;
  categorySlug: string;
  icon: IconName;
  image?: string;
}) {
  const quote = `/request-quote?category=${encodeURIComponent(categorySlug)}&item=${encodeURIComponent(name)}`;
  return (
    <article className="tile tile-hover flex h-full flex-col p-5">
      {image ? (
        <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl bg-sf">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <span className="mb-6 grid h-11 w-11 place-items-center rounded-xl bg-sf text-royal">
          <Icon name={icon} size={22} />
        </span>
      )}
      <p className="text-xs text-mu">{categoryName}</p>
      <h3 className="mt-1 text-lg">{name}</h3>
      <p className="mt-2 flex-1 text-sm text-mu">{description}</p>
      <p className="mt-1 text-xs text-mu">Specifications on request.</p>
      <Link href={quote} className={buttonClass("outline", true) + " mt-4 self-start"} aria-label={`Request a quote for ${name}`}>
        Request Quote
      </Link>
    </article>
  );
}