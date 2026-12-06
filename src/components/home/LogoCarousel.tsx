"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  folder: string;     // folder inside /public, e.g. "logo/Clients"
  count: number;      // number of images in this folder
  ext?: string;       // default "webp"
  reverse?: boolean;  // rotation direction
  speed?: number;     // cards per second (higher = faster)
  gap?: number;       // extra gap between cards, % of card width (8 to 25)
  className?: string;
};

const MIN_ITEMS = 9; // repeat logos until the ring has at least this many cards

export function LogoCarousel({
  eyebrow,
  title,
  folder,
  count,
  ext = "webp",
  reverse = false,
  speed = 0.45,
  gap = 12,
  className,
}: Props) {
  const base = Array.from({ length: count }, (_, i) => i + 1);
  const reps = Math.max(1, Math.ceil(MIN_ITEMS / Math.max(count, 1)));
  const items = Array.from({ length: reps }, (_, r) =>
    base.map((n) => ({ n, key: `${r}-${n}`, dup: r > 0 })),
  ).flat();
  const total = items.length;

  // No "/images" prefix. encodeURI handles spaces like "Brands Associated"
  const basePath = encodeURI(`/${folder}`);

  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const paused = useRef(false);

  useEffect(() => {
    const dir = reverse ? -1 : 1;
    let pos = 0;
    let last = performance.now();
    let raf = 0;

    const render = () => {
      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // signed distance from the centre, wrapped so the ring loops forever
        let o = (((i - pos) % total) + total) % total;
        if (o > total / 2) o -= total;

        const a = Math.abs(o);
        const s = Math.sign(o);
        const near = Math.min(a, 1);

        // horizontal position as % of card width, with the gap added
        const x =
          s *
          (near * (92 + gap) +
            Math.max(Math.min(a, 2) - 1, 0) * (78 + gap) +
            Math.max(a - 2, 0) * (68 + gap));

        const rotate = -s * near * 42; // tilt away from centre
        const scale = 1 - near * 0.14 - Math.max(Math.min(a, 3) - 1, 0) * 0.06;
        const opacity = Math.min(1, Math.max(0, 1 - Math.max(a - 2.5, 0)));

        el.style.transform = `translate(-50%, -50%) translateX(${x}%) rotateY(${rotate}deg) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(Math.round(100 - a * 10));
        el.style.pointerEvents = a > 2.5 ? "none" : "auto";

        const glow = glowRefs.current[i];
        if (glow) glow.style.opacity = String(1 - near); // glow only on the centre card
      }
    };

    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      if (!paused.current) {
        pos = (((pos + dir * speed * dt) % total) + total) % total;
      }
      render();
      raf = requestAnimationFrame(tick);
    };

    render();
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [total, reverse, speed, gap]);

  return (
    <section aria-label={title} className={cn("mx-auto mt-16 max-w-[1400px] px-5", className)}>
      <Reveal>
        <div className="mb-4 text-center">
          {eyebrow && <p className="text-sm font-medium text-royal">{eyebrow}</p>}
          <h2 className="mt-1 text-2xl sm:text-3xl">{title}</h2>
        </div>
      </Reveal>

      <div
        className="relative h-[240px] overflow-hidden sm:h-[290px]"
        style={{
          perspective: "1200px",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
        onTouchEnd={() => (paused.current = false)}
      >
        <ul>
          {items.map(({ n, key, dup }, i) => (
            <li
              key={key}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 h-32 w-44 list-none rounded-3xl border border-ln bg-white opacity-0 shadow-lg will-change-transform sm:h-40 sm:w-56"
            >
              {/* glow on the centre card */}
              <span
                ref={(el) => {
                  glowRefs.current[i] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-2 ring-royal shadow-[0_0_50px_6px_color-mix(in_srgb,var(--royal)_55%,transparent)]"
              />

              {/* logo: centred, full colour, scaled to fit the card */}
              <div className="absolute inset-0 p-4 sm:p-5">
                <div className="relative h-full w-full">
                  <Image
                    src={`${basePath}/${n}.${ext}`}
                    alt={dup ? "" : `${title} ${n}`}
                    fill
                    sizes="224px"
                    className="object-contain"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}