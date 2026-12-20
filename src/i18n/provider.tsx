"use client";

import { createContext, useContext, type ReactNode } from "react";
import { localizedPath, type Locale } from "./config";
import { translations } from "./translations";
import Link from "next/link";

const LocaleContext = createContext<Locale>("de");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function useTranslations() {
  return translations[useLocale()];
}

export function LocalizedLink({ href, ...props }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const locale = useLocale();
  return <Link href={localizedPath(href, locale)} {...props} />;
}
