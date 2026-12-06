import type { NavLink } from "@/types";
import { productCategories } from "./products";
import { solutions } from "./solutions";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products" },
      ...productCategories.map((c) => ({ label: c.name, href: `/products/${c.slug}` })),
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "All Solutions", href: "/solutions" },
      ...solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];
