"use client";
import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink } from "@/lib/whatsapp";
import { Leaf } from "./textures/BananaMotifs";

const links = [["Brands", "brands"], ["Daily Menu", "menu"], ["Salads", "healthy-indian-salads"], ["Dear Mutton Lovers", "dear-mutton-lovers"], ["Catering", "catering"], ["Visit Us", "visit"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { name, phone } = kitchen.businessInfo;
  const nav = links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 hover:text-fresh">{label}</a>);
  return (
    <header className="sticky top-0 z-50 border-b border-leaf/10 bg-paper/95 backdrop-blur">
      <div className="wrap !max-w-7xl flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-semibold text-leaf"><Leaf className="h-8 w-4 rotate-[25deg]" />{name}</a>
        <nav className="hidden gap-5 text-sm font-medium xl:flex">{nav}</nav>
        <div className="flex items-center gap-2">
          <a href={getDirectWhatsAppLink()} className="btn-y text-sm !px-4" aria-label={`WhatsApp ${phone}`}><MessageCircle size={18} /><span className="hidden sm:inline">WhatsApp {phone}</span></a>
          <button className="p-2 xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="wrap flex flex-col pb-4 font-medium xl:hidden">{nav}</nav>}
    </header>
  );
}
