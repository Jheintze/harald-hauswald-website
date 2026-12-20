"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { localizedPath, type Locale } from "../../i18n/config";
import { LocalizedLink, useLocale, useTranslations } from "../../i18n/provider";
import { CartLink } from "./cart-link";
import type { TranslationKey } from "../../i18n/translations";

const navigation: { label: TranslationKey; href: string }[] = [
  { label: "nav.news", href: "/news" },
  { label: "nav.gallery", href: "/gallery" },
  { label: "nav.publications", href: "/publications" },
  { label: "nav.about", href: "/about" },
  { label: "nav.archive", href: "/archiv" },
  { label: "nav.contact", href: "/contact" },
];

const subscribe = () => () => {};

export function SiteHeader({ initialPath }: { initialPath: string }) {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const path = hydrated ? pathname : initialPath;
  const languageLink = (language: Locale) => localizedPath(path, language);

  return (
    <header className="grid min-h-[104px] grid-cols-[1fr_auto_1fr] items-center gap-8 border-b border-[color:var(--border)] max-[900px]:grid-cols-[0.8fr_1.6fr_auto] max-[900px]:gap-5 max-[650px]:min-h-[88px] max-[650px]:grid-cols-[1fr_auto] max-[650px]:gap-4 max-[650px]:pt-[19px] max-[650px]:pb-[15px]">
      <LocalizedLink className="flex w-fit flex-col text-[17px] leading-[1.08] font-semibold tracking-[-0.035em] text-[color:var(--foreground)] max-[650px]:text-[15px]" href="/" aria-label={`Harald Hauswald — ${t["nav.home"]}`}>
        <span>Harald</span><span>Hauswald</span>
      </LocalizedLink>
      <nav className="flex items-center gap-[clamp(18px,2.5vw,38px)] text-[12px] text-[#c8c8c6] [&_a]:text-inherit [&_a:hover]:text-[color:var(--foreground)] max-[900px]:gap-[clamp(13px,2vw,22px)] max-[650px]:col-span-2 max-[650px]:row-[2] max-[650px]:justify-between max-[650px]:gap-2 max-[650px]:pt-[6px] max-[650px]:text-[11px]" aria-label={t["nav.main"]}>
        {navigation.map((item) => <LocalizedLink key={item.href} href={item.href}>{t[item.label]}</LocalizedLink>)}
      </nav>
      <div className="flex items-center justify-self-end gap-3 max-[650px]:col-[2] max-[650px]:row-[1]">
        <div className="flex items-center gap-[9px] font-mono text-[10px] tracking-[0.04em] text-[color:var(--muted)] [&_a[aria-current=page]]:text-[color:var(--foreground)]" aria-label={t["nav.language"]}>
          <a href={languageLink("de")} lang="de" hrefLang="de" aria-current={locale === "de" ? "page" : undefined}>DE</a>
          <span className="text-[#4e4e4d]" aria-hidden="true">/</span>
          <a href={languageLink("en")} lang="en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a>
        </div>
        <CartLink />
      </div>
    </header>
  );
}
