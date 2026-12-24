import { features } from "@/config/features";
import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink } from "@/lib/whatsapp";
import { DietMark, Midrib, Unfurl } from "./textures/BananaMotifs";

export default function DearMuttonLoversSection() {
  const m = kitchen.brands.dearMuttonLovers;
  const full = features.dearMuttonLoversFullMenuLive && m.dedicatedMenu.length > 0;
  return (
    <div id="dear-mutton-lovers">
      <Midrib from="#EAF3EA" to="#1E4620" />
      <section className="veins bg-leaf py-20 text-paper">
        <div className="wrap">
          <Unfurl><p className="font-semibold text-turmeric">{m.kicker}</p><h2 className="h2">{m.headline}</h2><p className="mt-4 max-w-xl text-lg">{m.intro}</p></Unfurl>
          <h3 className="mt-12 font-display text-2xl text-turmeric">{full ? "Full menu" : "Currently Serving from the Kitchen"}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {(full ? m.dedicatedMenu : m.items).filter((i) => i.isAvailable).map((i) => (
              <li key={i.id} className="lift flex items-center gap-3 rounded-2xl bg-paper p-6 text-ink"><DietMark diet={i.diet} /><span className="flex-1 font-display text-xl">{i.name}</span><span className="font-bold tabular-nums">₹{i.price}</span></li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-turmeric/50 p-6 md:flex-row md:items-center md:justify-between">
            {!full && <p className="font-display text-2xl">Full Dedicated Menu Launching Soon</p>}
            <a href={getDirectWhatsAppLink("today's mutton specials")} className="btn-y">Ask for today's mutton specials on WhatsApp</a>
          </div>
        </div>
      </section>
      <Midrib from="#1E4620" to="#FAF9F4" />
    </div>
  );
}
