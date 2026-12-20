import { galleryCategories, type GalleryImage } from "../gallery/gallery-data";
import { translations } from "../../i18n/translations";
import type { Locale } from "../../i18n/config";

export type PrintVariant = {
  id: string;
  format: string;
  type: "Digital Print" | "Labor Print";
  price: number;
  edition: number | null;
};

export const printVariants: PrintVariant[] = [
  { id: "30-digital", format: "30 × 40 cm", type: "Digital Print", price: 420, edition: null },
  { id: "30-labor", format: "30 × 40 cm", type: "Labor Print", price: 630, edition: null },
  { id: "40-digital", format: "40 × 50 cm", type: "Digital Print", price: 1750, edition: 20 },
  { id: "40-labor", format: "40 × 50 cm", type: "Labor Print", price: 2100, edition: 20 },
  { id: "50-digital", format: "50 × 60 cm", type: "Digital Print", price: 2750, edition: 20 },
  { id: "50-labor", format: "50 × 60 cm", type: "Labor Print", price: 3360, edition: 20 },
];

export const bookVariants = [
  { id: "unsigned", label: "Ohne Signatur", price: 39 },
  { id: "signed", label: "Mit Signatur", price: 49 },
];

type ProductBase = { slug: string; title: string; description: string; titleEn: string; descriptionEn: string; image: GalleryImage };
export type PrintProduct = ProductBase & { kind: "print" };
export type BookProduct = ProductBase & { kind: "book" };
export type Product = PrintProduct | BookProduct;
export type ProductOption = { id: string; label: string; price: number };

// Stable identifiers and editable placeholder copy, keyed by the gallery image path.
const printMetadata: Record<string, { slug: string; title: string; description: string; titleEn: string; descriptionEn: string }> = {
  "/placeholders/City1.jpg": { slug: "stadtmotiv-01", title: "Stadtmotiv I", description: "Eine fotografische Beobachtung im städtischen Raum.", titleEn: "City motif I", descriptionEn: "A photographic observation of urban space." },
  "/placeholders/City2.jpg": { slug: "stadtmotiv-02", title: "Stadtmotiv II", description: "Ein Blick über eine dicht bebaute Stadtlandschaft.", titleEn: "City motif II", descriptionEn: "A view across a densely built cityscape." },
  "/placeholders/City3.jpg": { slug: "stadtmotiv-03", title: "Stadtmotiv III", description: "Eine fotografische Studie einer schmalen Gasse.", titleEn: "City motif III", descriptionEn: "A photographic study of a narrow alley." },
  "/placeholders/Natur1.jpg": { slug: "naturmotiv-01", title: "Naturmotiv I", description: "Eine Berglandschaft im Nebel.", titleEn: "Nature motif I", descriptionEn: "A mountain landscape in the mist." },
  "/placeholders/Natur2.jpg": { slug: "naturmotiv-02", title: "Naturmotiv II", description: "Eine fotografische Nahaufnahme in winterlicher Umgebung.", titleEn: "Nature motif II", descriptionEn: "A photographic close-up in a winter setting." },
  "/placeholders/Natur3.jpg": { slug: "naturmotiv-03", title: "Naturmotiv III", description: "Eine Beobachtung an einem stillen Waldsee.", titleEn: "Nature motif III", descriptionEn: "An observation at a quiet forest lake." },
  "/placeholders/Random1.jpg": { slug: "arbeit-01", title: "Arbeit I", description: "Eine fotografische Studie von Gegenständen im Alltag.", titleEn: "Work I", descriptionEn: "A photographic study of everyday objects." },
  "/placeholders/Random2.jpg": { slug: "arbeit-02", title: "Arbeit II", description: "Eine fotografische Beobachtung alltäglicher Gegenstände.", titleEn: "Work II", descriptionEn: "A photographic observation of everyday objects." },
  "/placeholders/Random3.jpg": { slug: "arbeit-03", title: "Arbeit III", description: "Eine fotografische Studie eines Stilllebens.", titleEn: "Work III", descriptionEn: "A photographic study of a still life." },
};

export const bookProduct: BookProduct = {
  kind: "book", slug: "kadeo", title: "KaDeO",
  description: "Kaufhaus des Ostens – Gesichter eingefangen. Ein Bildband von Harald Hauswald im Format 280 × 280 mm.",
  titleEn: "KaDeO",
  descriptionEn: "Kaufhaus des Ostens – Gesichter eingefangen. A photobook by Harald Hauswald, 280 × 280 mm.",
  image: { src: "/kadeo.jpeg", alt: "Buchcover KaDeO", altEn: "KaDeO book cover" },
};

const galleryImages = new Map<string, GalleryImage>();
for (const category of galleryCategories) {
  for (const series of category.series) {
    for (const image of series.images) galleryImages.set(image.src, image);
  }
}

export const products: Product[] = [
  ...Array.from(galleryImages.values(), (image): PrintProduct => {
    const metadata = printMetadata[image.src];
    if (!metadata) throw new Error(`Produktdaten fehlen für ${image.src}`);
    return { kind: "print", image, ...metadata };
  }),
  bookProduct,
];

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function productForImage(src: string) {
  return products.find((product) => product.kind === "print" && product.image.src === src);
}

export function getOptions(product: Product, locale: Locale = "de"): ProductOption[] {
  const t = translations[locale];
  return product.kind === "print"
    ? printVariants.map((variant) => ({ id: variant.id, label: `${variant.format} · ${variant.type === "Digital Print" ? t["shop.digital"] : t["shop.darkroom"]}${variant.edition ? ", " + t["shop.limited"] : ""}`, price: variant.price }))
    : bookVariants.map((variant) => ({ ...variant, label: variant.id === "signed" ? t["shop.signed"] : t["shop.unsigned"] }));
}

export function formatPrice(price: number, locale: Locale = "de") {
  return new Intl.NumberFormat(locale === "en" ? "en-IE" : "de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);
}
