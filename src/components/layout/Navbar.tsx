"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { company } from "@/data/company";
import { ThemeToggle } from "./ThemeToggle";
import { buttonClass } from "@/components/ui/LinkButton";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => { setOpen(false); setExpanded(null); }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className="sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-24px)] max-w-[1080px]">
      <nav
        aria-label="Primary"
        className="relative flex items-center gap-2 rounded-full border border-ln bg-[color-mix(in_srgb,var(--tile)_82%,transparent)] py-1.5 pl-4 pr-2 shadow-[0_8px_30px_rgba(10,18,48,0.08)] backdrop-blur-xl"
      >
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${company.name} home`}>
          {/* Light theme logo */}
          <Image
            src="/logo/Logo_Dark.png"
            alt={company.name}
            width={2576}
            height={890}
            priority
            className="h-11 w-auto dark:hidden sm:h-12"
          />
          {/* Dark theme logo */}
          <Image
            src="/logo/Logo_Light.png"
            alt=""
            aria-hidden="true"
            width={2576}
            height={890}
            priority
            className="hidden h-11 w-auto dark:block sm:h-12"
          />
        </Link>

        <ul className="mx-auto hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href} className="group relative">
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition",
                  isActive(l.href) ? "bg-sf text-ink" : "text-mu hover:bg-sf hover:text-ink",
                )}
              >
                {l.label}
                {l.children && <ChevronDown size={14} aria-hidden="true" className="transition group-hover:rotate-180 group-focus-within:rotate-180" />}
              </Link>
              {l.children && (
                <div className="invisible absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="rounded-3xl border border-ln bg-tile p-2 shadow-xl">
                    {l.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-2xl px-4 py-2.5 text-sm text-mu transition hover:bg-sf hover:text-ink">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link href="/request-quote" className={cn(buttonClass("primary", true), "hidden sm:inline-flex")}>Get a Quote</Link>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ln bg-tile lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-[calc(100%+8px)] max-h-[75vh] overflow-y-auto rounded-3xl border border-ln bg-tile p-3 shadow-xl lg:hidden"
            >
              <ul>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <div className="flex items-center">
                      <Link href={l.href} className={cn("flex-1 rounded-2xl px-4 py-3 text-sm font-semibold", isActive(l.href) ? "bg-sf" : "")}>
                        {l.label}
                      </Link>
                      {l.children && (
                        <button
                          type="button"
                          aria-label={`Toggle ${l.label} menu`}
                          aria-expanded={expanded === l.label}
                          onClick={() => setExpanded(expanded === l.label ? null : l.label)}
                          className="grid h-10 w-10 place-items-center"
                        >
                          <ChevronDown size={16} className={cn("transition", expanded === l.label && "rotate-180")} />
                        </button>
                      )}
                    </div>
                    {l.children && expanded === l.label && (
                      <ul className="mb-1 ml-4 border-l border-ln pl-2">
                        {l.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm text-mu hover:text-ink">{c.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <Link href="/request-quote" className={cn(buttonClass("primary"), "mt-2 w-full")}>Get a Quote</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}