import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--f-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-body" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--f-deva" });

export const metadata: Metadata = { title: "Shankar Kitchens' | Gharelu meals in Pashan", description: "Daily meals, sweets and catering services. Order on WhatsApp or call 8007107868." };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${deva.variable}`}><body>{children}</body></html>;
}
