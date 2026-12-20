"use client";
import { useLocale, useTranslations } from "../i18n/provider";

import Image from "next/image";
import { LocalizedLink as Link } from "../i18n/provider";
import type { ReactNode } from "react";
import { NewsList } from "./components/news-list";
import { news } from "./news/news-data";
import { publicationCopy } from "./publications/publication-copy";

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 font-mono text-[10px] leading-[1.5] tracking-[0.075em] text-[color:var(--muted)] uppercase">
      {children}
    </p>
  );
}

function ArrowLink({
  children,
  href,
  className,
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <Link
      className={`inline-flex w-fit items-center justify-between gap-[26px] border-b border-[#585856] pb-[9px] text-[12px] leading-[1.3] text-[color:var(--foreground)] ${className ?? ""}`}
      href={href}
    >
      <span>{children}</span>
      <span
        className="text-[color:var(--muted)] text-[14px]"
        aria-hidden="true"
      >
        ↗
      </span>
    </Link>
  );
}

function NewsSection() {
  const t = useTranslations();
  return (
    <section
      className="pt-[clamp(92px,12vw,176px)] pb-[clamp(96px,12vw,170px)] max-[650px]:pt-[82px] max-[650px]:pb-[90px]"
      id="news"
      aria-labelledby="news-title"
    >
      <div className="flex items-end justify-between gap-6 border-b border-[color:var(--border)] pb-[30px] max-[650px]:pb-[23px]">
        <div>
          <h2
            className="mt-[13px] mb-0 ml-[-0.04em] text-[clamp(42px,5.5vw,76px)] leading-[0.95] font-[430] tracking-[-0.075em] max-[650px]:text-[52px]"
            id="news-title"
          >
            {t["nav.news"]}
          </h2>
        </div>
        <ArrowLink
          href="/news"
          className="mb-[5px] max-[650px]:gap-3 max-[650px]:text-[11px]"
        >
          {t["home.allNews"]}
        </ArrowLink>
      </div>
      <NewsList entries={news.slice(0, 3)} />
    </section>
  );
}

function FeaturedBook() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <section
      className="grid min-h-[570px] grid-cols-[minmax(0,1fr)_minmax(250px,0.8fr)_28px] items-center gap-[clamp(34px,8vw,126px)] bg-[var(--surface)] px-[clamp(24px,6.5vw,100px)] py-[clamp(46px,7vw,100px)] max-[900px]:grid-cols-[minmax(0,1fr)_minmax(210px,0.8fr)] max-[900px]:gap-12 max-[650px]:mx-[-20px] max-[650px]:flex max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[39px] max-[650px]:px-5 max-[650px]:pt-[58px] max-[650px]:pb-[52px]"
      id="books"
      aria-labelledby="book-section-title"
    >
      <div className="max-w-[410px]">
        <SectionEyebrow>{t["pub.new"]}</SectionEyebrow>
        <h2
          className="mt-[26px] mb-0 ml-[-0.04em] text-[clamp(39px,5.15vw,68px)] leading-[1.02] font-[430] tracking-[-0.075em] max-[650px]:text-[50px]"
          id="book-section-title"
        >
          KaDeO
        </h2>
        <p className="mt-4 mb-0 text-[clamp(18px,2vw,23px)] leading-[1.35] tracking-[-0.04em] text-[color:var(--foreground)]">
          {t["pub.subtitle"]}
        </p>

        <p className="mt-5 mb-[29px] max-w-[340px] text-[13px] leading-[1.8] text-[#aaa9a6] max-[650px]:mt-4 max-[650px]:mb-6">
          {publicationCopy[locale].first}
        </p>
        <ArrowLink href="/produkt/kadeo">{t["pub.order"]}</ArrowLink>
      </div>
      <figure className="m-0 min-w-0 max-[650px]:w-[min(80%,340px)] max-[650px]:self-center">
        <div className="relative aspect-square w-full">
          <Image
            src="/kadeo.jpeg"
            alt={t["pub.coverAlt"]}
            fill
            sizes="(max-width: 720px) 72vw, 310px"
            className="object-contain"
          />
        </div>
        <div className="flex items-baseline justify-between gap-5 pt-[15px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[color:var(--muted)]">
            {t["pub.format"]}
          </span>
          <span className="text-[13px] text-[color:var(--foreground)]">
            280 × 280 mm
          </span>
        </div>
      </figure>
      <div
        className="flex flex-col items-end justify-between self-stretch py-[3px] font-mono text-[9px] tracking-[0.04em] text-[color:var(--muted)] [writing-mode:vertical-rl] max-[900px]:hidden"
        aria-hidden="true"
      >
        {/* <span>Ausgewählte Arbeiten</span>
        <span>01 / 03</span> */}
      </div>
    </section>
  );
}

export default function Home() {
  const t = useTranslations();
  return (
    <main
      className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5"
      id="top"
    >
      <section
        className="relative grid min-h-[min(760px,calc(100svh-104px))] grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] items-stretch border-b border-[color:var(--border)] pt-[clamp(42px,6.4vw,100px)] pb-[74px] max-[900px]:min-h-[620px] max-[900px]:grid-cols-[0.88fr_1.12fr] max-[900px]:pt-[54px] max-[650px]:flex max-[650px]:flex-col max-[650px]:pt-[42px] max-[650px]:pb-14"
        id="works"
        aria-labelledby="hero-title"
      >
        <div
          className="relative flex min-h-[540px] flex-col items-start justify-center py-5 pr-7 pb-[68px] max-[900px]:min-h-[485px] max-[650px]:min-h-0 max-[650px]:px-0 max-[650px]:pt-0 max-[650px]:pb-[34px]"
          id="about"
        >
          <SectionEyebrow>{t["common.photographer"]}</SectionEyebrow>
          <h1
            className="mt-7 mb-0 ml-[-0.07em] text-[clamp(72px,8.45vw,138px)] leading-[0.83] font-[450] tracking-[-0.095em] max-[900px]:text-[clamp(65px,9vw,92px)] max-[650px]:mt-[21px] max-[650px]:text-[clamp(68px,17vw,108px)] min-[1500px]:text-[138px]"
            id="hero-title"
          >
            Harald
            <br />
            Hauswald<span className="text-[#92928e]"></span>
          </h1>
          <p className="mt-[34px] mb-0 max-w-[280px] text-[14px] leading-[1.7] text-[#aaa9a6] max-[650px]:mt-[22px] max-[650px]:text-[13px]">
            {t["home.intro"]}
          </p>
          <ArrowLink href="/gallery" className="mt-[30px] max-[650px]:mt-5">
            {t["home.explore"]}
          </ArrowLink>
          {/* <span
            className="absolute bottom-1 left-0 font-mono text-[9px] tracking-[0.06em] text-[color:var(--muted)] max-[650px]:hidden"
            aria-hidden="true"
          >
            52°31′ N&nbsp;&nbsp; 13°24′ E
          </span> */}
        </div>
        <figure className="relative min-h-[520px] min-w-0 self-stretch bg-[var(--surface)] max-[900px]:min-h-[475px] max-[650px]:aspect-[0.82] max-[650px]:min-h-0 max-[650px]:w-full">
          <Image
            src="/placeholders/hero.jpg"
            alt={t["home.heroAlt"]}
            fill
            priority
            sizes="(max-width: 720px) 100vw, 62vw"
            className="grayscale object-cover [object-position:center_53%]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex justify-between gap-5 bg-[rgb(17_17_17/78%)] px-4 py-[15px] font-mono text-[9px] tracking-[0.02em] text-[#d0d0ce] max-[650px]:p-3 max-[650px]:text-[8px]">
            <span>{t["home.caption"]}</span>
            <span>{t["home.study"]} / 01</span>
          </figcaption>
        </figure>
        <div
          className="absolute right-0 bottom-[23px] flex gap-6 font-mono text-[9px] tracking-[0.035em] text-[color:var(--muted)] max-[650px]:hidden"
          aria-hidden="true"
        >
          <span>{t["home.independent"]}</span>
          <span>{t["common.location"]}</span>
        </div>
      </section>
      <NewsSection />
      <FeaturedBook />
    </main>
  );
}
