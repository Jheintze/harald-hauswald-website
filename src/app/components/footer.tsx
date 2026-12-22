"use client";

import { LocalizedLink as Link, useTranslations } from "../../i18n/provider";

export function Footer({ year }: { year: number }) {
  const t = useTranslations();
  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }
  return (
    <footer
      className="mt-[clamp(36px,5vw,72px)] border-t border-[color:var(--border)] pt-5 pb-7 font-mono text-[12px] leading-[1.6] text-[color:var(--muted)] max-[650px]:text-[11px]"
      id="contact"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 max-[800px]:grid-cols-[auto_minmax(0,1fr)] max-[800px]:gap-x-3 max-[390px]:grid-cols-2 max-[390px]:gap-x-2">
        <span className="whitespace-nowrap">© Harald Hauswald {year}</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="col-start-2 row-start-1 cursor-pointer justify-self-center whitespace-nowrap py-1 hover:text-[color:var(--foreground)] focus-visible:outline focus-visible:outline-offset-4 max-[800px]:col-span-2 max-[800px]:col-start-1 max-[800px]:row-start-2 max-[390px]:col-span-1 max-[390px]:col-start-2 max-[390px]:row-start-1 max-[390px]:justify-self-end"
        >
          <span aria-hidden="true">↑</span> {t["legal.backToTop"]}
        </button>
        <nav className="col-start-3 row-start-1 flex flex-wrap items-center justify-end gap-x-2 gap-y-1 justify-self-end [&_a]:py-1 [&_a:hover]:text-[color:var(--foreground)] max-[800px]:col-start-2 max-[800px]:max-w-full max-[800px]:[&>span]:hidden max-[390px]:col-span-2 max-[390px]:col-start-1 max-[390px]:row-start-2 max-[390px]:justify-self-center">
          <Link href="/contact">{t["nav.contact"]}</Link>
          <span aria-hidden="true">·</span>
          <Link href="/impressum">{t["common.imprint"]}</Link>
          <span aria-hidden="true">·</span>
          <Link href="/datenschutz">{t["common.privacy"]}</Link>
        </nav>
      </div>
    </footer>
  );
}
