import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";

import "@/app/globals.css";
import { Header, Footer } from "@/components/Header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });

export const metadata: Metadata = {
  title: "Pro Path | How to Become a Professional Soccer Player",
  description:
    "Complete guide to becoming a pro soccer player. Age-based training plans, nutrition, sleep routines, and a daily checklist to track your progress."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebas.variable} font-sans`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
