import { kitchen } from "@/data/kitchen-data";
import { Leaf, Unfurl } from "./textures/BananaMotifs";

export default function BrandsOverview() {
  const { healthyIndianSalads: s, dearMuttonLovers: m, catering: c } = kitchen.brands;
  const cards = [
    { id: "healthy-indian-salads", title: s.headline, text: s.subtitle, look: "bg-tint" },
    { id: "dear-mutton-lovers", title: m.headline, text: m.intro, look: "veins bg-leaf text-paper" },
    { id: "catering", title: c.headline, text: c.capacity, look: "bg-cream" },
  ];
  return (
    <section id="brands" className="wrap py-20">
      <Unfurl><h2 className="h2 text-leaf">Our Kitchen Brands</h2></Unfurl>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {cards.map((x) => (
          <Unfurl key={x.id}><a href={`#${x.id}`} className={`lift flex h-full min-h-72 flex-col rounded-tl-[4rem] rounded-br-[4rem] p-8 ${x.look}`}>
            <Leaf className="h-14 w-7 rotate-[30deg] text-fresh" />
            <h3 className="mt-auto pt-8 font-display text-3xl">{x.title}</h3><p className="mt-3">{x.text}</p>
          </a></Unfurl>
        ))}
      </div>
    </section>
  );
}
