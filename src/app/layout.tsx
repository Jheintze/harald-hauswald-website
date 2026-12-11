import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harald Hauswald — Fotograf in Berlin",
  description:
    "Fotografien, Publikationen und Einblicke in das Archiv von Harald Hauswald, Fotograf in Berlin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
