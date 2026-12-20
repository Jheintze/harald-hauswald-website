export type Locale = "de" | "en";

const segments: Record<string, string> = {
  publications: "publications",
  archiv: "archive",
  impressum: "imprint",
  datenschutz: "privacy",
  warenkorb: "cart",
  produkt: "product",
  kasse: "checkout",
};
const reverse = Object.fromEntries(Object.entries(segments).map(([de, en]) => [en, de]));

export function localizedPath(path: string, locale: Locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const match = path.match(/^([^?#]*)(.*)$/)!;
  const parts = match[1].split("/").filter(Boolean);
  if (parts[0] === "en") parts.shift();
  if (locale === "en" && parts[0] === "books") parts[0] = "publications";
  if (locale === "en" && parts.length) parts[0] = segments[parts[0]] ?? parts[0];
  if (locale === "de" && parts.length) parts[0] = reverse[parts[0]] ?? parts[0];
  return (locale === "en" ? "/en" : "") + (parts.length ? "/" + parts.join("/") : locale === "de" ? "/" : "") + match[2];
}
