"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink } from "@/lib/whatsapp";
import { DietMark, Unfurl, ease } from "./textures/BananaMotifs";

export default function HealthySaladsSection() {
  const s = kitchen.brands.healthyIndianSalads;
  const [id, setId] = useState(s.macros[0].id);
  const active = s.macros.find((m) => m.id === id) ?? s.macros[0];
  return (
    <section id="healthy-indian-salads" className="bg-tint py-20">
      <div className="wrap">
        <Unfurl><p className="font-semibold text-fresh">{s.kicker}</p><h2 className="h2 text-leaf">{s.headline}</h2><p className="mt-3 text-lg">{s.subtitle}</p></Unfurl>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{s.pillars.map((p) => <li key={p.title}><h3 className="font-display text-xl">{p.title}</h3><p className="text-muted">{p.text}</p></li>)}</ul>
        <h3 className="mt-14 font-display text-3xl">Our Salads (1 Serving)</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {s.salads.map((x) => (
            <a key={x.id} href={getDirectWhatsAppLink(`the ${x.name}${x.isAvailable ? "" : " (availability)"}`)} className="lift rounded-3xl bg-white p-7">
              <div className="flex items-center justify-between"><h4 className="font-display text-2xl">{x.name}</h4><DietMark diet={x.diet} /></div>
              <p className="mt-4 text-4xl font-bold text-leaf tabular-nums">{x.protein}</p><p className="text-muted">{x.weight}</p>
              <p className="mt-3 text-xl font-bold tabular-nums">₹{x.price}{!x.isAvailable && " (unavailable)"}</p>
            </a>
          ))}
        </div>
        <h3 className="mt-14 font-display text-3xl">What Goes Into Your Salad</h3>
        <div className="mt-6 grid items-center gap-8 rounded-3xl bg-white p-6 md:grid-cols-2 md:p-10">
          <svg viewBox="0 0 42 42" className="mx-auto w-full max-w-xs" aria-hidden="true">
            {s.macros.map((m, n) => {
              const offset = s.macros.slice(0, n).reduce((a, b) => a + b.percent, 0);
              return <motion.circle key={m.id} cx="21" cy="21" r="15.9155" fill="none" stroke={m.color} transform="rotate(-90 21 21)" strokeDashoffset={-offset}
                initial={{ strokeDasharray: "0 100" }} whileInView={{ strokeDasharray: `${m.percent - 0.7} ${100.7 - m.percent}` }} viewport={{ once: true }}
                animate={{ strokeWidth: id === m.id ? 8 : 5 }} transition={{ duration: 0.7, ease }} onMouseEnter={() => setId(m.id)} onClick={() => setId(m.id)} className="cursor-pointer" />;
            })}
            <text x="21" y="23.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#182419">{active.percent}%</text>
          </svg>
          <div>
            {s.macros.map((m) => (
              <button key={m.id} onClick={() => setId(m.id)} onMouseEnter={() => setId(m.id)} aria-pressed={id === m.id} className={`block w-full rounded-lg p-2 text-left ${id === m.id ? "bg-cream" : ""}`}>
                <span className="flex justify-between text-sm font-semibold"><span>{m.label}</span><span className="tabular-nums">{m.percent}%</span></span>
                <span className="mt-1 block h-2 rounded-full bg-tint"><span className="block h-2 rounded-full" style={{ width: `${m.percent}%`, background: m.color }} /></span>
              </button>
            ))}
            <AnimatePresence mode="wait"><motion.p key={active.id} aria-live="polite" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 min-h-32">{active.ingredients}</motion.p></AnimatePresence>
          </div>
        </div>
        <p className="mt-6 rounded-2xl bg-turmeric p-6 font-display text-2xl">{s.pairing}</p>
        <h3 className="mt-14 font-display text-3xl">Subscription Plans</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {s.plans.filter((p) => p.isAvailable).map((p) => (
            <a key={p.id} href={getDirectWhatsAppLink(`the ${p.name} salad plan`)} className={`lift rounded-3xl p-7 ${p.highlight ? "bg-turmeric" : "bg-white"}`}>
              <h4 className="font-display text-2xl">{p.name}{p.highlight && ` (${p.highlight})`}</h4>
              <p>{p.salads} salads at ₹{p.perSalad} / salad</p><p className="mt-4 text-4xl font-bold tabular-nums">₹{p.total.toLocaleString("en-IN")}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
