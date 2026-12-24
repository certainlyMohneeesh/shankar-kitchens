import type { Diet, KitchenConfig, MenuItem } from "@/types/kitchen";

const item = (name: string, price: number, diet: Diet = "veg", extra: Partial<MenuItem> = {}): MenuItem =>
  ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, price, diet, isAvailable: true, ...extra });
const mutton = { brand: "dear-mutton-lovers" } as const;
const sweet: Partial<MenuItem> = { tags: ["sweet"] };

const dailyMenu: KitchenConfig["dailyMenu"] = [
  { id: "thalis", label: "Thalis", note: "Rice + Dal, Sweet, 3 Rotis, Salad & Tadka is common in all Thalis", items: [
    item("Veg Thali", 200), item("Paneer Thali", 225), item("Egg Roast Thali", 225, "egg"), item("Paneer + Veg Thali", 250),
    item("Paneer + Egg Thali", 250, "egg"), item("Paneer + Chicken Thali", 300, "non-veg"), item("Chicken + Egg Thali", 300, "non-veg"),
    item("Mutton + Egg Thali", 375, "non-veg", mutton), item("Chicken + Mutton Thali", 400, "non-veg", mutton) ] },
  { id: "combos", label: "Rice/Roti Combos", note: "3 Tawa Rotis or Flavoured Rice (Curd, Lemon, Tamarind or Steam) as per choice", items: [
    item("Rice/Roti + Veg Sabzi", 120), item("Rice/Roti + Paneer Sabzi", 150), item("Rice/Roti + Egg Roast", 150, "egg"),
    item("Rice/Roti + Chicken Curry", 170, "non-veg"), item("Rice/Roti + Mutton Curry", 200, "non-veg", mutton) ] },
  { id: "mains", label: "Curries & Mains", items: [
    item("Chef's Special Mixed Veg", 175), item("Egg Onion Roast Masala", 175, "egg"), item("Paneer Lehsun Roast Masala", 200),
    item("Special Dal Tadka", 200), item("Chicken Curry", 250, "non-veg"), item("Lemon Chicken Starter", 250, "non-veg"),
    item("Black Pepper Mutton Curry", 400, "non-veg", mutton) ] },
  { id: "sides", label: "Sweets & Sides", items: [
    item("Rabdi (250 gm)", 250, "veg", sweet), item("Kheer (250 gm)", 275, "veg", sweet), item("Tawa Chapati", 12), item("Curd Rice", 150),
    item("Lemon Rice", 100), item("Puliyogare (Tamarind Rice)", 100), item("Salad / Tadka / Plain Rice", 50) ] },
];

export const kitchen: KitchenConfig = {
  businessInfo: {
    name: "Shankar Kitchens'",
    tagline: "Daily meals. Sweets & Catering services.",
    specialties: "Biryani, Curries & South Indian Preparations' specialist",
    marathi: "आमच्याकडे घरगुती पद्धतीचे उत्कृष्ट जेवण मिळते.",
    invocations: ["!! ध्यान !! नृत्य !! तांडव !!", "!! जय नाथ संप्रदाय !! जय भवानी !!"],
    phone: "8007107868", countryCode: "91",
    prepTime: "Wait time, 10 mins for preparation",
    address: "Shop no 5, Ground Floor, Besides Amar Super Market, Bhagwati Nagar CHS, Jai Bhawani Nagar, Sutarwadi Road, Pashan.",
  },
  dailySpecial: { title: "Daily Special", text: "Ask on WhatsApp for today's fresh gharelu special", isAvailable: true },
  dailyMenu,
  brands: {
    healthyIndianSalads: {
      kicker: "A Shankar Kitchens' Brand", headline: "Healthy Indian Salads",
      subtitle: "Made for the Indian palate. Full of protein, full of taste.",
      pillars: [
        { title: "Indian taste", text: "Salads designed for Indian flavours" },
        { title: "Customisable", text: "Tailored to your individual needs" },
        { title: "Full meal option", text: "Pair with curd, lemon or tamarind rice" },
        { title: "High protein", text: "Up to 70 g protein per serving" } ],
      salads: [
        { id: "paneer-salad", name: "Paneer Salad", protein: "55 g protein", weight: "400 to 450 g", price: 250, diet: "veg", isAvailable: true },
        { id: "chicken-salad", name: "Chicken Salad", protein: "70 g protein", weight: "400 to 450 g", price: 250, diet: "non-veg", isAvailable: true } ],
      macros: [
        { id: "protein", label: "Protein source", percent: 40, color: "#1E4620", ingredients: "Paneer, chicken or mutton (any one, or a mix)" },
        { id: "greens", label: "Greens", percent: 20, color: "#4C8C3F", ingredients: "Palak (spinach), methi (fenugreek leaves), drumstick leaves, shepu (dill leaves), chawli bhaji, laal bhaji, pudina (mint leaves), mooli ke patte (radish leaves)" },
        { id: "sprouts", label: "Sprouts", percent: 15, color: "#9BBF5A", ingredients: "Mixed sprouts such as moong, matki, chana and more" },
        { id: "seeds", label: "Seeds, Nuts & Spices", percent: 15, color: "#F2B729", ingredients: "Kalonji (nigella seeds), kaju (cashew), badam (almond), kadhi patta (curry leaves), black pepper, chia seeds, ajwain, saunf (fennel), til safed (white sesame), til kali (black sesame), pumpkin seeds, sunflower seeds, groundnut (peanut), coconut powder, flax seeds (alsi), methi seeds (fenugreek)" },
        { id: "veg", label: "Vegetables", percent: 10, color: "#B4472B", ingredients: "Onion, tomatoes, green chillies, lasoon (garlic), adrak (ginger)" } ],
      pairing: "Make it a full meal. Served with curd rice, lemon rice and tamarind rice for a complete, healthy meal experience.",
      plans: [
        { id: "starter", name: "Starter", salads: 10, perSalad: 200, total: 2000, isAvailable: true },
        { id: "regular", name: "Regular", salads: 20, perSalad: 185, total: 3700, isAvailable: true },
        { id: "monthly", name: "Monthly", salads: 30, perSalad: 170, total: 5100, highlight: "Best Value", isAvailable: true } ],
    },
    dearMuttonLovers: {
      kicker: "A Shankar Kitchens' Brand", headline: "Dear Mutton Lovers",
      intro: "Slow-cooked, homestyle Indian mutton, made with authentic spices and the patience it deserves.",
      items: dailyMenu.flatMap((c) => c.items).filter((i) => i.brand === "dear-mutton-lovers").sort((a, b) => b.price - a.price),
      dedicatedMenu: [],
    },
    catering: {
      kicker: "Bulk Orders & Celebrations", headline: "Shankar Kitchens – Catering Services",
      capacity: "Serving gatherings & events for up to 500 people",
      specialties: ["All kinds of Dum Biryanis", "South Indian Breakfasts & Meals", "North Indian Curries & Kebabs", "Chinese Preparations", "Traditional Sweets (Rabdi & Kheer)"],
      festival: "Prepared in a separate vegetarian kitchen",
    },
  },
};
