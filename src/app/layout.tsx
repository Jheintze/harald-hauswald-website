import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harald Hauswald — Photographer, Berlin",
  description:
    "Photographs, publications and notes from the archive of Harald Hauswald, photographer in Berlin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
