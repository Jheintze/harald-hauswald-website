import type { Locale } from "./config";
import { galleryCategories, type GalleryImage } from "../app/gallery/gallery-data";
import type { NewsEntry } from "../app/news/news-data";

export function localizedRecord<T extends { en: object }>(item: T, locale: Locale): T & T["en"] {
  return (locale === "en" ? { ...item, ...item.en } : item) as T & T["en"];
}

export function galleryTitle(item: { title: string; titleEn: string }, locale: Locale) {
  return locale === "en" ? item.titleEn : item.title;
}

export function galleryImage(image: GalleryImage, locale: Locale) {
  return { ...image, alt: locale === "en" ? image.altEn : image.alt };
}

export function galleryAlt(src: string, locale: Locale) {
  const image = galleryCategories.flatMap((category) => category.series.flatMap((series) => series.images))
    .find((item) => item.src === src);
  return image ? galleryImage(image, locale).alt : undefined;
}

export function localizeNews(item: NewsEntry, locale: Locale) {
  if (locale === "de") return item;
  return {
    ...item, ...item.en,
    externalLink: item.externalLink && {
      ...item.externalLink, label: item.en.externalLabel ?? item.externalLink.label,
    },
  };
}

export function publicationDate(value: string, locale: Locale) {
  if (locale === "de") return value;
  const months: Record<string, number> = {
    Januar: 1, Februar: 2, März: 3, April: 4, Mai: 5, Juni: 6,
    Juli: 7, August: 8, September: 9, Oktober: 10, November: 11, Dezember: 12,
  };
  const match = value.match(/^(\d+)\.\s*([^\d]+?)\s+(\d{4})$/);
  if (!match || !months[match[2]]) return value;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(Number(match[3]), months[match[2]] - 1, Number(match[1]))));
}
