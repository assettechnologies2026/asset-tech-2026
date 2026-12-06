import type { ProductCategory } from "@/types";

// Categories only. No prices, stock, specifications or brand claims are made.
export const productCategories: ProductCategory[] = [
  {
    slug: "computing",
    name: "Computing",
    shortName: "Computing",
    tagline: "Laptops, desktops and workstations.",
    description: "Business laptops, desktops and workstations for offices, teams and demanding workloads.",
    icon: "laptop",
    image: "/images/products/computing.webp",
    items: [
      { name: "Business Laptops", description: "Portable computing for business teams." },
      { name: "Desktop Computers", description: "Everyday desktops for offices and workspaces." },
      { name: "Workstations", description: "High-performance systems for demanding workloads." },
      { name: "Mini PCs", description: "Compact systems for space-conscious setups." },
      { name: "All-in-One PCs", description: "Display and computer in a single, tidy unit." },
    ],
  },
  {
    slug: "components",
    name: "Computer Components",
    shortName: "Components",
    tagline: "Processors, memory, graphics and power.",
    description: "Core components for building, upgrading and repairing business systems.",
    icon: "cpu",
    image: "/images/products/components.webp",
    items: [
      { name: "Processors", description: "CPUs for desktops, workstations and servers." },
      { name: "Motherboards", description: "Boards to match your processor and form factor." },
      { name: "RAM", description: "Memory upgrades and replacements." },
      { name: "Graphics Cards", description: "Graphics hardware for design and compute work." },
      { name: "Power Supplies", description: "Reliable power for desktops and workstations." },
      { name: "PC Cabinets", description: "Cabinets and chassis for custom builds." },
      { name: "Cooling Solutions", description: "Air and liquid cooling for stable operation." },
    ],
  },
  {
    slug: "servers-storage",
    name: "Servers & Storage",
    shortName: "Servers & Storage",
    tagline: "Rack and tower servers, NAS, SAN and backup.",
    description: "Server and storage infrastructure for core business workloads and data protection.",
    icon: "server",
    image: "/images/products/servers-storage.webp",
    items: [
      { name: "Rack Servers", description: "Rack-mounted servers for core workloads." },
      { name: "Tower Servers", description: "Tower servers for offices and branch locations." },
      { name: "NAS", description: "Network-attached storage for shared files." },
      { name: "SAN", description: "Shared block storage for larger environments." },
      { name: "SSDs and HDDs", description: "Solid-state and hard disk drives." },
      { name: "Backup Solutions", description: "Disk and tape-based backup and data protection." },
    ],
  },
  {
    slug: "networking",
    name: "Networking",
    shortName: "Networking",
    tagline: "Routers, switches, firewalls and Wi-Fi.",
    description: "Networking equipment for reliable connectivity across offices and sites.",
    icon: "network",
    image: "/images/products/networking.webp",
    items: [
      { name: "Routers", description: "Routing for office and site connectivity." },
      { name: "Switches", description: "Wired switching for business networks." },
      { name: "Firewalls", description: "Perimeter security for your network." },
      { name: "Wireless Access Points", description: "Wi-Fi coverage for workspaces." },
      { name: "Network Accessories", description: "Connectivity accessories and add-ons." },
    ],
  },
  {
    slug: "peripherals",
    name: "Peripherals & Accessories",
    shortName: "Peripherals",
    tagline: "Monitors, input devices, printers and power backup.",
    description: "Displays, input devices, printing, scanning, cabling and power backup for the office.",
    icon: "keyboard",
    image: "/images/products/peripherals.webp",
    items: [
      { name: "Monitors", description: "Displays for every workspace." },
      { name: "Keyboards", description: "Input devices for office use." },
      { name: "Mouse", description: "Mice for office use." },
      { name: "Printers", description: "Printing for the office." },
      { name: "Scanners", description: "Document scanning for the office." },
      { name: "Cables and Adapters", description: "Cabling and adapters for connecting equipment." },
      { name: "UPS and Power Backup", description: "Power backup to protect equipment." },
    ],
  },
];

export const getCategory = (slug: string) => productCategories.find((c) => c.slug === slug);

export const allProductItems = productCategories.flatMap((c) =>
  c.items.map((i) => ({ ...i, categorySlug: c.slug, categoryName: c.name, icon: c.icon })),
);