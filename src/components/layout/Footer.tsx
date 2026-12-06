import Link from "next/link";
import Image from "next/image";
import { company } from "@/data/company";
import { productCategories } from "@/data/products";
import { solutions } from "@/data/solutions";

const col = "block py-1 text-sm text-mu transition hover:text-royal";

export function Footer() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-[1200px] px-5 pb-6">
      <div className="tile p-8 sm:p-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-4 inline-flex items-center" aria-label={`${company.name} home`}>
              {/* Light theme logo */}
              <Image
                src="/logo/Logo_Dark.png"
                alt={company.name}
                width={2576}
                height={890}
                className="h-16 w-auto dark:hidden sm:h-20"
              />
              {/* Dark theme logo */}
              <Image
                src="/logo/Logo_Light.png"
                alt=""
                aria-hidden="true"
                width={2576}
                height={890}
                className="hidden h-16 w-auto dark:block sm:h-20"
              />
            </Link>
            <p className="max-w-sm text-sm text-mu">
              Your trusted partner for enterprise IT hardware and technology solutions.
            </p>
            {company.social.length > 0 && (
              <ul className="mt-4 flex gap-3">
                {company.social.map((s) => (
                  <li key={s.href}><a href={s.href} rel="noopener noreferrer" target="_blank" className="text-sm text-mu hover:text-royal">{s.label}</a></li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="mb-2 text-sm">Navigate</h2>
            <Link className={col} href="/">Home</Link>
            <Link className={col} href="/products">Products</Link>
            <Link className={col} href="/solutions">Solutions</Link>
            <Link className={col} href="/about">About Us</Link>
            <Link className={col} href="/contact">Contact Us</Link>
            <Link className={col} href="/request-quote">Request a Quote</Link>
          </nav>
          <nav aria-label="Product categories">
            <h2 className="mb-2 text-sm">Products</h2>
            {productCategories.map((c) => (
              <Link key={c.slug} className={col} href={`/products/${c.slug}`}>{c.shortName}</Link>
            ))}
          </nav>
          <div>
            <h2 className="mb-2 text-sm">Contact</h2>
            <address className="text-sm not-italic text-mu">
              {company.address.lines.map((l) => (<span key={l} className="block">{l}</span>))}
            </address>
            {company.email && <a className={col + " mt-2"} href={`mailto:${company.email}`}>{company.email}</a>}
            {company.phone && <a className={col} href={`tel:${company.phone}`}>{company.phone}</a>}
          </div>
        </div>
        <div className="mt-8 grid gap-6 border-t border-ln pt-6 md:grid-cols-[1fr_auto]">
          <nav aria-label="Solutions" className="flex flex-wrap gap-x-5 gap-y-1">
            {solutions.map((s) => (
              <Link key={s.slug} className={col} href={`/solutions/${s.slug}`}>{s.title}</Link>
            ))}
          </nav>
          <p className="text-[13px] text-mu">© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}