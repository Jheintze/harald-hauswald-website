import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/site-header";
import { Footer } from "./components/footer";

export const metadata: Metadata = {
  title: "Harald Hauswald — Fotograf in Berlin",
  description:
    "Fotografien, Publikationen und Einblicke in das Archiv von Harald Hauswald, Fotograf in Berlin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5">
          <SiteHeader />
        </div>
        {children}
        <div className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5">
          <Footer />
        </div>
      </body>
    </html>
  );
}
