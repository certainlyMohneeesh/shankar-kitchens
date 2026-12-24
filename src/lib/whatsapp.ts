import { kitchen } from "@/data/kitchen-data";
import type { OrderDraftItem } from "@/types/kitchen";

const { phone, countryCode, name } = kitchen.businessInfo;
export const telLink = `tel:+${countryCode}${phone}`;

export function getDirectWhatsAppLink(intent?: string): string {
  const text = `Hi ${name}, I'd like to inquire about ${intent ?? "your menu"}.`;
  return `https://wa.me/${countryCode}${phone}?text=${encodeURIComponent(text)}`;
}

/** Phase 2, unused in the UI: turns an order draft into a WhatsApp message body. */
export function formatAutoWhatsAppOrderMessage(items: OrderDraftItem[], customerNote?: string): string {
  const lines = items.map((i) => `${i.quantity} x ${i.name}: ₹${i.quantity * i.unitPrice}`);
  const total = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
  return [`Hi ${name}, I'd like to order:`, ...lines, `Total: ₹${total}`, customerNote ? `Note: ${customerNote}` : ""].filter(Boolean).join("\n");
}
