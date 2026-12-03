import type { Metadata } from "next";
import { dict } from "@/i18n/dict";
import type { RouteKey } from "@/lib/routes";

type PageKey = Exclude<RouteKey, "home">;

// Share previews (WhatsApp, Facebook, X, LinkedIn) read only the static HTML, and each page has one URL for both
// languages, so the preview carries French then English. Next replaces the whole `openGraph` object of the layout
// when a page sets its own, so everything a preview needs is repeated here: title, text, address, picture.
// (`url: "./"` is the page's own address, as in the layout.)
/**
 * Metadata of an inner page: its own title and description for search results, and its own share card
 * (title in both languages, both descriptions, the page address and a picture made for it: public/og/<key>.jpg,
 * built by scripts/make-og.mjs).
 */
export function pageMetadata(key: PageKey): Metadata {
  const fr = dict.fr.meta.pages[key];
  const en = dict.en.meta.pages[key];
  // "Films | EGC Studio · Films" says nothing twice: the English name is added only when it differs
  const names = fr.title === en.title ? fr.title : `${fr.title} · ${en.title}`;
  const title = `${fr.title} | EGC Studio${fr.title === en.title ? "" : ` · ${en.title}`}`;
  const description = `${fr.description} / ${en.description}`;
  const images = [{ url: `og/${key}.jpg`, width: 1200, height: 630, alt: `${names} | EGC Studio` }];
  return {
    title: fr.title,
    description: fr.description,
    openGraph: { type: "website", siteName: "EGC Studio", locale: "fr_FR", alternateLocale: ["en_US"], title, description, url: "./", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}
