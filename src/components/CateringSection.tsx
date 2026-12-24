import { Phone } from "lucide-react";
import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink, telLink } from "@/lib/whatsapp";
import { Leaf, Unfurl } from "./textures/BananaMotifs";

export default function CateringSection() {
  const c = kitchen.brands.catering;
  return (
    <section id="catering" className="wrap py-20">
      <Unfurl><p className="font-semibold text-fresh">{c.kicker}</p><h2 className="h2 text-leaf">{c.headline}</h2><p className="mt-4 text-xl">{c.capacity}</p></Unfurl>
      <ul className="mt-8 flex flex-wrap gap-3">{c.specialties.map((s) => <li key={s} className="rounded-full bg-tint px-5 py-3 font-semibold">{s}</li>)}</ul>
      <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-cream p-8 md:flex-row md:items-center">
        <Leaf className="h-20 w-10 text-fresh" />
        <div className="flex-1"><h3 className="font-display text-2xl">Festival Orders</h3><p className="text-lg font-bold">{c.festival}</p></div>
        <a href={getDirectWhatsAppLink("a festival pre-order")} className="btn-y">Pre-order on WhatsApp</a>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 text-leaf">
        <a href={getDirectWhatsAppLink("catering")} className="btn-y">Inquire for Catering on WhatsApp</a>
        <a href={telLink} className="btn-o"><Phone size={18} />Call {kitchen.businessInfo.phone}</a>
      </div>
    </section>
  );
}
