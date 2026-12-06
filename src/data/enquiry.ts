import { productCategories } from "./products";

export const categoryOptions: { slug: string; label: string }[] = [
  ...productCategories.map((c) => ({ slug: c.slug, label: c.name })),
  { slug: "solutions", label: "Software & IT Services" },
];
