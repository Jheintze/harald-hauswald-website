import "./globals.css";
import { SiteHeader } from "./components/site-header";
import { Footer } from "./components/footer";
import { LocaleProvider } from "../i18n/provider";
import { siteRequest } from "../i18n/server";
import { pageMetadata } from "../i18n/metadata";

export async function generateMetadata() {
  const { locale, path, origin } = await siteRequest();
  return pageMetadata(locale, path, origin);
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, path } = await siteRequest();
  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <LocaleProvider locale={locale}>
        <div className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5">
          <SiteHeader initialPath={path} />
        </div>
        {children}
        <div className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5">
          <Footer year={new Date().getUTCFullYear()} />
        </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
