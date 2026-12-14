"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { galleryCategories } from "../gallery/gallery-data";

export function GalleryOverview() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(70px,9vw,120px)] max-[650px]:px-5 max-[650px]:pt-10">
      <header className="mb-[clamp(42px,6vw,76px)]">
        <h1 className="m-0 text-[30px] font-[430] leading-[1.05] tracking-[-0.065em] max-[650px]:text-[28px]">
          Galerie
        </h1>
        <p className="mt-3 mb-0 max-w-[620px] text-[13px] leading-[1.65] text-[color:var(--muted)]">
          Fotografische Arbeiten aus verschiedenen Jahren und Perspektiven. Eine
          Auswahl von Serien, Beobachtungen und Momentaufnahmen.
        </p>
      </header>

      <div className="space-y-[clamp(42px,6vw,76px)]">
        {galleryCategories.map((category, categoryIndex) => (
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
                {category.title}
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
                    aria-label={`${category.title}: ${series.title} ansehen`}
                  >
                    <div className="relative aspect-[0.82] overflow-hidden bg-[var(--surface)]">
                      <Image
                        src={series.coverImage.src}
                        alt={series.coverImage.alt}
                        fill
                        sizes="(max-width: 650px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover grayscale transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 pt-[13px]">
                      <span className="text-[14px] font-[430] tracking-[-0.025em]">
                        {series.title}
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
