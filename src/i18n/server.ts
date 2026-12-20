import { headers } from "next/headers";
import type { Locale } from "./config";

export async function siteRequest() {
  const h = await headers();
  return {
    locale: (h.get("x-site-locale") === "en" ? "en" : "de") as Locale,
    path: h.get("x-site-path") ?? "/",
    origin: process.env.SITE_URL ?? h.get("x-site-origin") ?? "http://localhost:3000",
  };
}
