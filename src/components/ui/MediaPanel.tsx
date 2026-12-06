import Image from "next/image";
import { Icon } from "./Icon";
import type { IconName } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Shows a real photo when `src` is set (optimised via next/image), otherwise an icon panel.
 * Drop photos into /public/images and set `image` in the data files to use them.
 */
export function MediaPanel({
  src, alt, icon, className,
}: { src?: string; alt: string; icon: IconName; className?: string }) {
  return (
    <div className={cn("group relative aspect-[16/10] overflow-hidden rounded-[22px] bg-gradient-to-br from-sf to-[color-mix(in_srgb,var(--royal)_18%,var(--sf))]", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
      ) : (
        <div role="img" aria-label={alt} className="grid h-full place-items-center text-royal">
          <Icon name={icon} size={84} strokeWidth={1.3} className="transition duration-500 group-hover:scale-110" />
        </div>
      )}
    </div>
  );
}
