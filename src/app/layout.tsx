import type { Metadata, Viewport } from "next";
import { Commissioner, Exo_2 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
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

// Shows the intro video before first paint, once per session and never for
// reduced motion. Removed again if the app script never takes over.
const introFlag = `(function(d){try{if(sessionStorage.getItem("intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){return}d.dataset.intro="";setTimeout(function(){if(d.dataset.intro==="")delete d.dataset.intro},5000)})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${exo.variable} ${commissioner.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: revealFlag }} />
        <script dangerouslySetInnerHTML={{ __html: introFlag }} />
        <Intro />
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
