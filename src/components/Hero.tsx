import { kitchen } from "@/data/kitchen-data";
import { getDirectWhatsAppLink } from "@/lib/whatsapp";
import { DriftLeaf, Steam, Unfurl } from "./textures/BananaMotifs";

export default function Hero() {
  const b = kitchen.businessInfo;
  const thalis = kitchen.dailyMenu[0];
  return (
    <section id="top" className="grid lg:grid-cols-[1.15fr_1fr]">
      <div className="px-5 py-16 md:px-12 lg:py-24">
        <h1 className="font-display text-6xl leading-none text-leaf md:text-8xl">{b.name}</h1>
        <p lang="mr" className="mt-6 max-w-xl font-deva text-2xl leading-relaxed md:text-3xl">{b.marathi}</p>
        <p className="mt-4 font-semibold">{b.tagline}</p><p className="text-muted">{b.specialties}</p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold"><Steam />Freshly prepared — 10 mins wait time</p>
        <div className="mt-8 flex flex-wrap gap-3 text-leaf">
          <a href="#menu" className="btn-y">Explore Menu</a><a href={getDirectWhatsAppLink("placing an order")} className="btn-o">Order on WhatsApp</a>
        </div>
      </div>
      <div className="veins relative flex items-center justify-center overflow-hidden bg-leaf px-5 py-16">
        <DriftLeaf className="-right-10 -top-10 h-80 w-40 text-fresh/50" />
        <Unfurl className="relative w-full max-w-md">
          <div className="rounded-[50%_8px_50%_8px/22%_8px_22%_8px] bg-fresh px-8 py-12 text-paper shadow-2xl">
            <div className="flex justify-center text-turmeric"><Steam /></div>
            <h2 className="text-center font-display text-3xl">On the leaf today</h2>
            <ul className="mt-6 divide-y divide-paper/20">
              {thalis.items.filter((i) => i.isAvailable).slice(0, 4).map((i) => <li key={i.id} className="flex justify-between py-3"><span>{i.name}</span><span className="font-semibold tabular-nums">₹{i.price}</span></li>)}
            </ul>
            <p className="mt-4 text-center text-sm">{thalis.note}</p>
          </div>
        </Unfurl>
      </div>
    </section>
  );
}
