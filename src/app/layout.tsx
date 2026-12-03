import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif, Mrs_Saint_Delafield, Poppins } from "next/font/google";
import { LangProvider } from "@/components/LangProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import { AssistantLazy } from "@/components/AssistantLazy";
import { TransitionProvider } from "@/components/TransitionProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveals } from "@/components/Reveals";
import { Interactions } from "@/components/Interactions";
import { MotionControl } from "@/components/MotionControl";
import { TitleSync } from "@/components/TitleSync";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// The two faces below only rebuild the logo: script "egc" and bold italic "studio.".
const script = Mrs_Saint_Delafield({
  variable: "--font-script-face",
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: "800",
  style: "italic",
  subsets: ["latin"],
});

// Italic serif accent for a few words in headings ("un seul regard"), for an editorial touch.
const serif = Instrument_Serif({
  variable: "--font-serif-face",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = `https://xtruck.github.io${basePath}/`;
const description = "EGC Studio, photographe, vidéaste, infographiste et créateur de sites web à Abidjan : cérémonies, événements, portraits, films, design graphique et sites web.";
const descriptionEn = "EGC Studio, photographer, videographer, graphic designer and web creator in Abidjan: ceremonies, events, portraits, films, graphic design and websites.";
// Share previews (WhatsApp, Facebook, X) read only this static HTML and every page has one URL for
// both languages, so the preview text carries French then English. The image does the same.
const shareTitle = "EGC Studio | Photo, vidéo, design et web · Photo, video, design and web";
const shareDescription = `${description} / ${descriptionEn}`;

export const metadata: Metadata = {
  // Absolute base for share previews (WhatsApp, Facebook); otherwise they point at localhost.
  metadataBase: new URL(siteUrl),
  title: { default: "EGC Studio | Photo, vidéo, design et web", template: "%s | EGC Studio" },
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "EGC Studio",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    title: shareTitle,
    description: shareDescription,
    url: "./",
    images: [{ url: "og.png?v=2", width: 1200, height: 630, alt: "EGC Studio, photo, vidéo, design et web / photo, video, design and web" }],
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription, images: ["og.png?v=2"] },
};

export const viewport: Viewport = { themeColor: "#ffc400" };

// Runs while the HTML is still parsing, before anything is drawn. The full intro plays on every
// load (a refresh included); only a visitor who turned on data saver gets a plain dark cover that
// fades out quickly.
// The Skip button works before the page's scripts have arrived (slow connections): a click lifts the
// cover at once and leaves a flag that the intro reads when it starts.
const skipScript = `document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-pre-skip]");if(!b)return;window.__egcSkipEarly=true;var c=document.querySelector("[data-preloader]");if(c){c.style.transition="opacity .25s";c.style.opacity="0";c.style.pointerEvents="none"}b.style.display="none"},true)`;
// The full intro plays on a visitor's first visit only (a returning visitor, within 30 days, goes straight to the page).
// Tooling (scripts/smoke.mjs, make-web-shots.mjs) sets localStorage "egc-intro" to "quick" to skip it.
const bootScript = `(function(){var d=document.documentElement,q=false;try{var c=navigator.connection;q=!!(c&&c.saveData)}catch(e){}try{q=q||localStorage.getItem("egc-intro")==="quick"}catch(e){}if(q){d.dataset.intro="quick";return}try{var t=+localStorage.getItem("egc-intro-seen")||0;if(Date.now()-t<2592e6)d.dataset.intro="skip";else localStorage.setItem("egc-intro-seen",String(Date.now()))}catch(e){}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}#studio`,
  name: "EGC Studio",
  description,
  url: siteUrl,
  image: `${siteUrl}og.png?v=2`,
  logo: `${siteUrl}logo-256.png`,
  inLanguage: ["fr", "en"],
  // The four crafts, as search engines list a studio's services (no prices: Egu sets them in his quote)
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photographie", alternateName: "Photography", url: `${siteUrl}photo/` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vidéographie", alternateName: "Videography", url: `${siteUrl}films/` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Design graphique", alternateName: "Graphic design", url: `${siteUrl}design/` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Création de sites web", alternateName: "Web design", url: `${siteUrl}web/` } },
    ],
  },
  email: "vegcstudio@gmail.com",
  telephone: "+2250160668682",
  areaServed: "Abidjan, Côte d'Ivoire",
  address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
  founder: { "@type": "Person", name: "Egu" },
  sameAs: ["https://www.instagram.com/egc_studio225", "https://www.tiktok.com/@egc_studio225"],
  knowsAbout: ["Photographie", "Vidéographie", "Design graphique", "Création de sites web", "Photography", "Videography", "Graphic design", "Web design"],
  availableLanguage: ["fr", "en"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${bricolage.variable} ${script.variable} ${poppins.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="grain min-h-full font-sans">
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script dangerouslySetInnerHTML={{ __html: skipScript }} />
        {/* Without JavaScript the intro cannot run, so it must not cover the page */}
        <noscript>
          <style>{"[data-preloader],[data-pre-skip]{display:none!important}"}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LangProvider>
          <SmoothScroll />
          <TransitionProvider>
            <Preloader />
            <Nav />
            <main>{children}</main>
            <Footer />
            <Reveals />
            <Interactions />
            <MotionControl />
            <TitleSync />
            <WhatsAppButton />
            <AssistantLazy />
          </TransitionProvider>
        </LangProvider>
      </body>
    </html>
  );
}
