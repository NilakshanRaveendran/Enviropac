import type { Metadata, Viewport } from "next";
import { Commissioner, Exo_2 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import "./globals.css";

const exo = Exo_2({
  variable: "--font-exo",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "EnviroPac | Plastic bags and film, made to your size", template: "%s | EnviroPac" },
  description:
    "EnviroPac makes plastic film and turns it into garbage, compostable, food, retail and medical bags, in your size and with your print.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Turns on the reveal start states before first paint. If the app script never
// arrives, the flag is removed again so nothing stays hidden.
const revealFlag = `(function(d){d.dataset.js="";setTimeout(function(){if(!("revealReady" in d.dataset))delete d.dataset.js},5000)})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${exo.variable} ${commissioner.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: revealFlag }} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
