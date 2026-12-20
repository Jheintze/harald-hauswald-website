"use client";
import { useLocale, useTranslations } from "../../i18n/provider";
import { galleryImage, galleryTitle } from "../../i18n/content";

import Image from "next/image";
import { LocalizedLink as Link } from "../../i18n/provider";
import { motion, useReducedMotion } from "motion/react";
import { galleryCategories } from "../gallery/gallery-data";

export function GalleryOverview({ categorySlug }: { categorySlug?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const categories = categorySlug ? galleryCategories.filter((item) => item.slug === categorySlug) : galleryCategories;
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(70px,9vw,120px)] max-[650px]:px-5 max-[650px]:pt-10">
      <header className="mb-[clamp(42px,6vw,76px)]">
        <h1 className="m-0 text-[30px] font-[430] leading-[1.05] tracking-[-0.065em] max-[650px]:text-[28px]">{categorySlug ? galleryTitle(categories[0], locale) : t["nav.gallery"]}</h1>
        {!categorySlug && <p className="mt-3 mb-0 max-w-[620px] text-[13px] leading-[1.65] text-[color:var(--muted)]">{t["gallery.intro"]}</p>}
      </header>

      <div className="space-y-[clamp(42px,6vw,76px)]">
        {categories.map((category, categoryIndex) => (
          <motion.section
            key={category.slug}
            aria-labelledby={`category-${category.slug}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.42,
              delay: shouldReduceMotion ? 0 : categoryIndex * 0.04,
            }}
          >
            <div className="mb-5 flex items-end justify-between border-b border-[color:var(--border)] pb-[14px]">
              <h2
                className="m-0 text-[21px] font-[430] leading-[1.1] tracking-[-0.045em]"
                id={`category-${category.slug}`}
              >
                {galleryTitle(category, locale)}
              </h2>
              <span className="font-mono text-[9px] tracking-[0.04em] text-[color:var(--muted)]">
                {String(category.series.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {category.series.map((series) => (
                <motion.div
                  key={series.slug}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.36 }}
                >
                  <Link
                    className="group block focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--foreground)]"
                    href={`/gallery/${category.slug}/${series.slug}`}
                    aria-label={`${galleryTitle(category, locale)}: ${galleryTitle(series, locale)} · ${t["gallery.view"]}`}
                  >
                    <div className="relative aspect-[0.82] overflow-hidden bg-[var(--surface)]">
                      <Image
                        src={series.coverImage.src}
                        alt={galleryImage(series.coverImage, locale).alt}
                        fill
                        sizes="(max-width: 650px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover grayscale transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 pt-[13px]">
                      <span className="text-[14px] font-[430] tracking-[-0.025em]">
                        {galleryTitle(series, locale)}
                      </span>
                      <span
                        className="font-mono text-[10px] text-[color:var(--muted)]"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </main>
  );
}
