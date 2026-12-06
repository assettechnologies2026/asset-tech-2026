import type { IconName, Partner } from "@/types";

// Only details that appear in the supplied template/brief. Anything unverified is left out.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://assettech.in").replace(/\/$/, "");

export const company = {
  name: "Asset Technologies",
  tagline: "Powering Businesses with Smarter Technology.",
  description:
    "Asset Technologies is an IT solutions provider dedicated to delivering cutting-edge technology and innovative solutions to businesses. We supply IT hardware, software, peripherals and services, and take a personalized approach to every project, developing tailored solutions that align with each client’s goals and support long-term success.",
  address: {
    lines: [
      "1st Floor, 21, Plot 72/74, Sattar Building,",
      "Phulaji Buwa Nagre Path,",
      "Near Grant Road Railway Station,",
      "Grant Road East, Mumbai,",
      "Maharashtra – 400007",
    ],
    street: "1st Floor, 21, Plot 72/74, Sattar Building, Phulaji Buwa Nagre Path, Near Grant Road Railway Station, Grant Road East",
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400007",
    country: "IN",
  },
  // The template's address ("assettechnilogies.co.in") looks misspelled and does not match assettech.in.
  // It is deliberately NOT hard-coded: set NEXT_PUBLIC_CONTACT_EMAIL once the address is confirmed.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  // No verified phone number, business hours or social profiles were provided.
  phone: null as string | null,
  hours: null as string | null,
  social: [] as { label: string; href: string }[],
};

export const mapEmbedUrl =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("Sattar Building, Phulaji Buwa Nagre Path, Grant Road East, Mumbai 400007") +
  "&output=embed";

export const strengths: { title: string; icon: IconName; text: string }[] = [
  { title: "Technical Excellence", icon: "cpu", text: "Deep domain knowledge across IT solutions, kept current with industry advances." },
  { title: "Innovation and Adaptability", icon: "layers", text: "Technology choices that move with changing business needs." },
  { title: "Comprehensive Service Portfolio", icon: "boxes", text: "Hardware, software, networking, storage and services from one team." },
  { title: "Client-Centric Approach", icon: "headset", text: "Open communication and collaboration, from consultation through support." },
  { title: "Proven Track Record", icon: "shield", text: "A reputation built on dependable delivery for business customers." },
  { title: "Scalability and Flexibility", icon: "cloud", text: "Infrastructure that scales with your business." },
];

export const whyChoose: { title: string; icon: IconName; text: string }[] = [
  { title: "Technical Expertise", icon: "cpu", text: "Deep domain knowledge across IT solutions, kept current with industry advances." },
  { title: "Customized Solutions", icon: "code", text: "A personalized approach that matches technology to each business’s needs." },
  { title: "Strategic Partnerships", icon: "network", text: "Vendor relationships that broaden the range of products and services we offer." },
  { title: "Customer-Centric Approach", icon: "headset", text: "Open communication and collaboration, from consultation through support." },
];

export const processSteps = [
  "Understand Business Requirements",
  "Recommend the Right Technology",
  "Procurement & Configuration",
  "Deployment & Integration",
  "Support & Maintenance",
];

// Add confirmed partner/client logos here (files in /public/images). Empty arrays hide the logo walls.
export const partners: Partner[] = [];
export const clients: Partner[] = [];
