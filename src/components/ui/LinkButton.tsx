import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "dark" | "white";
const styles: Record<Variant, string> = {
  primary: "bg-gradient-to-br from-royal to-royal2 text-white hover:shadow-[0_10px_24px_rgba(29,78,216,0.35)]",
  outline: "bg-tile text-ink border border-ln hover:border-royal",
  dark: "bg-ink text-bg hover:shadow-[0_10px_24px_rgba(10,18,48,0.3)]",
  white: "bg-white text-navy hover:shadow-[0_10px_24px_rgba(0,0,0,0.25)]",
};

export function buttonClass(variant: Variant = "primary", small = false) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0",
    small ? "px-4 py-2 text-[13px]" : "px-6 py-3 text-sm",
    styles[variant],
  );
}

export function LinkButton({
  href, variant = "primary", small, className, children,
}: { href: string; variant?: Variant; small?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn(buttonClass(variant, small), className)}>
      {children}
    </Link>
  );
}
