export type IconName =
  | "laptop" | "cpu" | "server" | "hard-drive" | "network" | "keyboard" | "shield"
  | "cloud" | "code" | "headset" | "layers" | "truck" | "boxes" | "database";

export interface ProductItem {
  name: string;
  description: string;
}

export interface ProductCategory {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: IconName;
  /** Optional path under /public/images. Falls back to an icon panel when absent. */
  image?: string;
  items: ProductItem[];
}

export interface Solution {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: IconName;
  image?: string;
  benefits: string[];
  useCases: string[];
}

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface Partner {
  name: string;
  logo: string;
  href?: string;
}
