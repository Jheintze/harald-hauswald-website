import type { Metadata } from "next";
import { localizedPath, type Locale } from "./config";
import { translations, type TranslationKey } from "./translations";
import { galleryCategories } from "../app/gallery/gallery-data";
import { findProduct } from "../app/shop/products";

export function pageMetadata(locale: Locale, path: string, origin: string): Metadata {
  const t = translations[locale];
  const dePath = localizedPath(path, "de").replace(/^\/books(?=\/|$)/, "/publications");
  const parts = dePath.split("/").filter(Boolean);
  const labels: Record<string, string> = {
    news: t["nav.news"], gallery: t["nav.gallery"], publications: t["nav.publications"],
    books: t["nav.publications"], about: t["nav.about"], archiv: t["nav.archive"],
    contact: t["nav.contact"], impressum: t["common.imprint"],
    datenschutz: t["common.privacy"], warenkorb: t["nav.cart"], kasse: t["checkout.title"],
  };
  const descriptions: Record<string, TranslationKey> = {
    news: "meta.news", gallery: "meta.gallery", publications: "meta.publications",
    books: "meta.publications", about: "meta.about", archiv: "meta.archive",
    contact: "meta.contact", impressum: "meta.legal", datenschutz: "meta.legal",
    produkt: "meta.shop", warenkorb: "meta.shop", kasse: "meta.shop",
  };
  let description = t[descriptions[parts[0]] ?? "meta.description"];
  let title = labels[parts[0]] ?? "";
  if (parts[0] === "gallery" && parts[1]) {
    const category = galleryCategories.find((item) => item.slug === parts[1]);
    const series = category?.series.find((item) => item.slug === parts[2]);
    title = series ? (locale === "en" ? series.titleEn : series.title) :
      category ? (locale === "en" ? category.titleEn : category.title) : title;
  }
  if (parts[0] === "produkt" && parts[1]) {
    const product = findProduct(parts[1]);
    if (product) {
      title = locale === "en" ? product.titleEn : product.title;
      description = locale === "en" ? product.descriptionEn : product.description;
    }
  }
  const base = new URL(origin);
  const deUrl = new URL(localizedPath(dePath, "de"), base).toString();
  const enUrl = new URL(localizedPath(dePath, "en"), base).toString();
  return {
    title: title ? `${title} — Harald Hauswald` : t["meta.title"],
    description,
    alternates: { canonical: locale === "en" ? enUrl : deUrl, languages: { de: deUrl, en: enUrl, "x-default": deUrl } },
  };
}
