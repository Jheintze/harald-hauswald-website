"use client";
import { useTranslations } from "../../i18n/provider";
import { useLocale } from "../../i18n/provider";
import { archiveCopy } from "./archive-copy";
import Image from "next/image";
import { ArrowLink } from "../components/arrow-link";

export default function ArchivPage() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(82px,10vw,132px)] max-[650px]:px-5 max-[650px]:pt-10">
      <div className="mt-[clamp(20px,3vw,40px)] grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-start gap-[clamp(40px,5vw,76px)] max-[760px]:grid-cols-1 max-[760px]:gap-8">
        <figure className="m-0 w-full">
          <div className="relative aspect-[1200/811] w-full bg-[var(--surface)]">
            <Image
              src="/hauswaldarchiv.jpg"
              alt={t["archive.portrait"]}
              fill
              sizes="(max-width: 760px) 90vw, 50vw"
              className="object-cover grayscale"
            />
          </div>
        </figure>

        <div className="max-w-[680px] pt-1">
          <h1 className="m-0 ml-[-0.055em] text-[clamp(40px,4vw,54px)] leading-[0.98] font-[430] tracking-[-0.085em] max-[650px]:text-[42px]">{t["nav.archive"]}</h1>

          <section className="mt-8" aria-labelledby="lebenswerk-title">
            <h2 className="m-0 text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]" id="lebenswerk-title">{t["archive.life"]}</h2>
            <p className="mt-4 mb-0 max-w-[620px] text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">{archiveCopy[locale].life}</p>
          </section>

          <section className="mt-10 border-t border-[color:var(--border)] pt-6" aria-labelledby="archivbeschreibung-title">
            <h2 className="m-0 text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]" id="archivbeschreibung-title">{t["archive.description"]}</h2>
            <div className="mt-5 max-w-[680px] space-y-4 text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">
              <p>{archiveCopy[locale].first}</p>
              <p>{archiveCopy[locale].negatives}</p>
              <p>{archiveCopy[locale].work}</p>
              <p>{archiveCopy[locale].second}</p>
              <p>{archiveCopy[locale].exhibitions}</p>
            </div>
          </section>

          <section className="mt-10 border-t border-[color:var(--border)] pt-6" aria-labelledby="archiv-kontakt-title">
            <h2 className="m-0 text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]" id="archiv-kontakt-title">{t["nav.contact"]}</h2>
            <p className="mt-5 mb-6 max-w-[620px] text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">{archiveCopy[locale].contact}</p>
            <ArrowLink href="/contact">{t["common.contact"]}</ArrowLink>
          </section>
        </div>
      </div>
    </main>
  );
}
