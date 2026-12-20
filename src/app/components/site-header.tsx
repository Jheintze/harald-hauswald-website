import Link from "next/link";
import { CartLink } from "./cart-link";

const navigation = [
  { label: "Aktuelles", href: "/news" },
  { label: "Galerie", href: "/gallery" },
  { label: "Publikationen", href: "/publications" },
  { label: "Über", href: "/about" },
  { label: "Archiv", href: "/archiv" },
  { label: "Kontakt", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="grid min-h-[104px] grid-cols-[1fr_auto_1fr] items-center gap-8 border-b border-[color:var(--border)] max-[900px]:grid-cols-[0.8fr_1.6fr_auto] max-[900px]:gap-5 max-[650px]:min-h-[88px] max-[650px]:grid-cols-[1fr_auto] max-[650px]:gap-4 max-[650px]:pt-[19px] max-[650px]:pb-[15px]">
      <Link className="flex w-fit flex-col text-[17px] leading-[1.08] font-semibold tracking-[-0.035em] text-[color:var(--foreground)] max-[650px]:text-[15px]" href="/" aria-label="Harald Hauswald — Startseite">
        <span>Harald</span>
        <span>Hauswald</span>
      </Link>
      <nav className="flex items-center gap-[clamp(18px,2.5vw,38px)] text-[12px] text-[#c8c8c6] [&_a]:text-inherit [&_a:hover]:text-[color:var(--foreground)] max-[900px]:gap-[clamp(13px,2vw,22px)] max-[650px]:col-span-2 max-[650px]:row-[2] max-[650px]:justify-between max-[650px]:gap-2 max-[650px]:pt-[6px] max-[650px]:text-[11px]" aria-label="Hauptnavigation">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-self-end gap-3 max-[650px]:col-[2] max-[650px]:row-[1]">
      <div className="flex items-center gap-[9px] font-mono text-[10px] tracking-[0.04em] text-[color:var(--muted)] [&_span[aria-current=page]]:text-[color:var(--foreground)]" aria-label="Sprachauswahl">
        <span aria-current="page">DE</span>
        <span className="text-[#4e4e4d]">/</span>
        <span>EN</span>
      </div>
      <CartLink />
      </div>
    </header>
  );
}
