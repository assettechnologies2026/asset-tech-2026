export type WhatsAppData = {
  type?: "contact" | "quote";
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  category?: string;
  requirement?: string;
  quantity?: string;
  budget?: string;
  message?: string;
};

export const whatsappEnabled = Boolean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

export function buildWhatsAppUrl(d: WhatsAppData): string | null {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!number) return null;

  const title = d.type === "quote" ? "*New Quote Request*" : "*New Enquiry*";
  const rows: [string, string | undefined][] = [
    ["Name", d.fullName],
    ["Company", d.company],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Category", d.category],
    ["Requirement", d.requirement],
    ["Quantity", d.quantity],
    ["Budget", d.budget],
    ["Message", d.message?.slice(0, 500)],
  ];

  const body = rows
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `*${k}:* ${v!.trim()}`);

  const text = [title, "", ...body].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}