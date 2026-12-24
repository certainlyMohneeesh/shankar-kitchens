"use client";
import { useState } from "react";
import { Check, Copy, MapPin, MessageCircle, Phone } from "lucide-react";
import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink, telLink } from "@/lib/whatsapp";
import { Midrib } from "./textures/BananaMotifs";

export default function VisitFooter() {
  const b = kitchen.businessInfo;
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(b.address); setStatus("copied"); }
    catch { setStatus("failed"); }
    setTimeout(() => setStatus("idle"), 2500);
  };
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name} ${b.address}`)}`;
  return (
    <footer id="visit">
      <Midrib from="#FAF9F4" to="#1E4620" />
      <div className="veins bg-leaf py-16 text-paper">
        <div className="wrap">
          <h2 className="h2">Visit Us</h2>
          <address className="mt-5 max-w-lg text-lg not-italic">{b.address}</address><p className="mt-2 text-turmeric">{b.prepTime}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={copy} className="btn-o">{status === "copied" ? <Check size={18} /> : <Copy size={18} />}{status === "copied" ? "Address copied" : status === "failed" ? "Couldn't copy, select the text" : "Copy Address"}</button>
            <a href={maps} target="_blank" rel="noreferrer" className="btn-o"><MapPin size={18} />Open in Google Maps</a>
            <a href={telLink} className="btn-o"><Phone size={18} />Call {b.phone}</a>
            <a href={getDirectWhatsAppLink()} className="btn-y"><MessageCircle size={18} />Order on WhatsApp</a>
          </div>
          <div lang="mr" className="mt-14 border-t border-paper/20 pt-8 text-center font-deva">
            <p className="text-xl">{b.marathi}</p>{b.invocations.map((v) => <p key={v} className="mt-2 text-sm text-paper/80">{v}</p>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
