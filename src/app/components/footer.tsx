"use client";

import { LocalizedLink as Link, useTranslations } from "../../i18n/provider";

export function Footer({ year }: { year: number }) {
  const t = useTranslations();
  function scrollToTop() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }
  return (
    <footer className="mt-[clamp(36px,5vw,72px)] border-t border-[color:var(--border)] pt-5 pb-7 font-mono text-[12px] leading-[1.6] text-[color:var(--muted)] max-[650px]:text-[11px]" id="contact">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-4 max-[850px]:grid-cols-[minmax(0,1fr)_auto] max-[650px]:gap-x-2">
        <span className="whitespace-nowrap">© Harald Hauswald {year}</span>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 max-[850px]:col-span-2 max-[850px]:row-[2] max-[850px]:justify-start max-[650px]:gap-x-5">
          <Link href="/contact">{t["nav.contact"]}</Link>
          <Link href="/impressum">{t["common.imprint"]}</Link>
          <Link href="/datenschutz">{t["common.privacy"]}</Link>
        </div>
        <span className="justify-self-end whitespace-nowrap max-[850px]:col-[2] max-[850px]:row-[1] max-[340px]:whitespace-normal max-[340px]:text-right">{t["common.location"]}</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="justify-self-end whitespace-nowrap text-left hover:text-[color:var(--foreground)] focus-visible:outline focus-visible:outline-offset-4 max-[850px]:col-[2] max-[850px]:row-[3]"
        >
          {t["legal.backToTop"]} <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
