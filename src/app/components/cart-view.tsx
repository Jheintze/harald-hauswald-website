"use client";

import Image from "next/image";
import Link from "next/link";
import { setCartQuantity, useCart } from "../shop/cart-store";
import { findProduct, formatPrice, getOptions } from "../shop/products";
import { ArrowLink } from "./arrow-link";

export function CartView() {
  const { items, count } = useCart();
  const subtotal = items.reduce((sum, item) => {
    const product = findProduct(item.productSlug);
    const option = product && getOptions(product).find((entry) => entry.id === item.optionId);
    return sum + (option?.price ?? 0) * item.quantity;
  }, 0);

  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(70px,10vw,130px)] max-[650px]:px-5">
      <h1 className="m-0 text-[clamp(40px,5vw,68px)] font-[430] leading-[1] tracking-[-0.075em]">Warenkorb</h1>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-[color:var(--muted)]">{count} Artikel</p>
      {items.length === 0 ? (
        <div className="mt-10 border-t border-[color:var(--border)] pt-6">
          <p className="mb-6 text-[15px] text-[#aaa9a6]">Ihr Warenkorb ist noch leer.</p>
          <ArrowLink href="/gallery">Galerie entdecken</ArrowLink>
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-[minmax(0,1fr)_minmax(220px,0.32fr)] items-start gap-[clamp(30px,5vw,80px)] max-[850px]:grid-cols-1">
          <div className="border-t border-[color:var(--border)]">
            {items.map((item) => {
              const product = findProduct(item.productSlug);
              const option = product && getOptions(product).find((entry) => entry.id === item.optionId);
              if (!product || !option) return null;
              return (
                <article key={`${item.productSlug}:${item.optionId}`} className="grid grid-cols-[100px_minmax(0,1fr)_auto] gap-5 border-b border-[color:var(--border)] py-5 max-[650px]:grid-cols-[76px_minmax(0,1fr)] max-[650px]:gap-3">
                  <Link href={`/produkt/${product.slug}`} className="relative aspect-square bg-[var(--surface)]">
                    <Image src={product.image.src} alt={product.image.alt} fill sizes="100px" className="object-contain" />
                  </Link>
                  <div>
                    <Link href={`/produkt/${product.slug}`} className="text-[17px] font-medium">{product.title}</Link>
                    <p className="mt-1 text-[13px] text-[color:var(--muted)]">{option.label}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <label className="flex items-center gap-2 text-[12px] text-[color:var(--muted)]">Menge
                        <input type="number" min={1} max={99} value={item.quantity}
                          onChange={(event) => { const value = Number(event.target.value); if (value >= 1 && value <= 99) setCartQuantity(item.productSlug, item.optionId, value); }}
                          className="w-16 border border-[color:var(--border)] bg-[var(--surface)] px-2 py-1 text-[color:var(--foreground)]" />
                      </label>
                      <button type="button" className="text-[12px] text-[color:var(--muted)] underline underline-offset-4 hover:text-[color:var(--foreground)]"
                        onClick={() => setCartQuantity(item.productSlug, item.optionId, 0)}>Entfernen</button>
                    </div>
                  </div>
                  <p className="m-0 text-right text-[15px] max-[650px]:col-start-2 max-[650px]:text-left">{formatPrice(option.price * item.quantity)}</p>
                </article>
              );
            })}
          </div>
          <aside className="border-t border-[color:var(--border)] pt-5">
            <div className="flex justify-between gap-4 text-[15px]"><span>Zwischensumme</span><span>{formatPrice(subtotal)}</span></div>
            <p className="mt-4 text-[12px] leading-[1.6] text-[color:var(--muted)]">Bei Fotoprints kommen 19 % Mehrwertsteuer und Versandkosten hinzu.</p>
            <div className="mt-6"><ArrowLink href="/gallery">Weiter zur Galerie</ArrowLink></div>
          </aside>
        </div>
      )}
    </main>
  );
}
