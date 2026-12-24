"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink } from "@/lib/whatsapp";
import type { Diet } from "@/types/kitchen";
import { DietMark, Unfurl, ease } from "./textures/BananaMotifs";

type Filter = "all" | Diet;
const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, { id: "veg", label: "Veg" }, { id: "egg", label: "Egg" }, { id: "non-veg", label: "Non-Veg" }];

function Pills<T extends string>({ group, options, value, onChange }: { group: string; options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={group} className="flex flex-wrap gap-1">
      {options.map((o) => (
        <button key={o.id} onClick={() => onChange(o.id)} aria-pressed={value === o.id} className="relative min-h-11 rounded-full px-4 text-sm font-semibold">
          {value === o.id && <motion.span layoutId={group} className="absolute inset-0 rounded-full bg-turmeric" transition={{ duration: 0.45, ease }} />}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function DailyMenuSection() {
  const [tab, setTab] = useState(kitchen.dailyMenu[0].id);
  const [diet, setDiet] = useState<Filter>("all");
  const category = kitchen.dailyMenu.find((c) => c.id === tab) ?? kitchen.dailyMenu[0];
  const items = category.items.filter((i) => diet === "all" || i.diet === diet);
  const special = kitchen.dailySpecial;
  return (
    <section id="menu" className="wrap py-20">
      <Unfurl><h2 className="h2 text-leaf">Daily Gharelu Menu</h2></Unfurl>
      {special.isAvailable && (
        <a href={getDirectWhatsAppLink("today's special")} className="lift mt-8 block rounded-2xl bg-cream p-6">
          <h3 className="font-display text-2xl">{special.title}</h3><p>{special.text}</p>
        </a>
      )}
      <div className="mt-8 space-y-3"><Pills group="Category" options={kitchen.dailyMenu} value={tab} onChange={setTab} /><Pills group="Diet" options={filters} value={diet} onChange={setDiet} /></div>
      {category.note && <p className="mt-6 text-muted">{category.note}</p>}
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {items.map((i) => (
          <li key={i.id} className={`lift flex items-center gap-3 rounded-xl bg-white p-4 ${i.isAvailable ? "" : "opacity-60"}`}>
            <DietMark diet={i.diet} /><span className="flex-1 font-medium">{i.name}{!i.isAvailable && " (unavailable today)"}</span><span className="font-bold tabular-nums">₹{i.price}</span>
          </li>
        ))}
      </ul>
      {!items.length && <p className="mt-4">No dishes match this filter here. Choose All to see the full list.</p>}
    </section>
  );
}
