export type Diet = "veg" | "egg" | "non-veg";
export interface MenuItem { id: string; name: string; price: number; diet: Diet; isAvailable: boolean; tags?: "sweet"[]; brand?: "dear-mutton-lovers"; }
export interface MenuCategory { id: string; label: string; note?: string; items: MenuItem[]; }
export interface Salad { id: string; name: string; protein: string; weight: string; price: number; diet: Diet; isAvailable: boolean; }
export interface Macro { id: string; label: string; percent: number; color: string; ingredients: string; }
export interface Plan { id: string; name: string; salads: number; perSalad: number; total: number; highlight?: string; isAvailable: boolean; }
export interface OrderDraftItem { itemId: string; name: string; unitPrice: number; quantity: number; }
export interface KitchenConfig {
  businessInfo: { name: string; tagline: string; specialties: string; marathi: string; invocations: string[]; phone: string; countryCode: string; prepTime: string; address: string; };
  dailySpecial: { title: string; text: string; isAvailable: boolean };
  dailyMenu: MenuCategory[];
  brands: {
    healthyIndianSalads: { kicker: string; headline: string; subtitle: string; pillars: { title: string; text: string }[]; salads: Salad[]; macros: Macro[]; pairing: string; plans: Plan[] };
    dearMuttonLovers: { kicker: string; headline: string; intro: string; items: MenuItem[]; dedicatedMenu: MenuItem[] };
    catering: { kicker: string; headline: string; capacity: string; specialties: string[]; festival: string };
  };
}
