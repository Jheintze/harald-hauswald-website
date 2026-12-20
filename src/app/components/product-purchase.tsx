"use client";
import { useLocale, useTranslations } from "../../i18n/provider";

import { LocalizedLink as Link } from "../../i18n/provider";
import { useState } from "react";
import { addCartItem } from "../shop/cart-store";
import { formatPrice, getOptions, type Product } from "../shop/products";

export function ProductPurchase({ product }: { product: Product }) {
  const t = useTranslations();
  const locale = useLocale();
  const options = getOptions(product, locale);
  const [optionId, setOptionId] = useState(options[0].id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const option = options.find((item) => item.id === optionId)!;
  const control = "w-full border border-[color:var(--border)] bg-[var(--surface)] px-3 py-3 text-[14px] text-[color:var(--foreground)] focus-visible:outline-1 focus-visible:outline-[color:var(--foreground)]";

  return (
    <>
      <form className="mt-7 space-y-5" onSubmit={(event) => {
        event.preventDefault();
        addCartItem(product.slug, optionId, quantity);
        setAdded(true);
      }}>
        <div>
          <label htmlFor="product-option" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.06em] text-[color:var(--muted)]">
            {product.kind === "print" ? t["shop.option"] : t["shop.edition"]}
          </label>
          <select id="product-option" className={control} value={optionId} onChange={(event) => { setOptionId(event.target.value); setAdded(false); }}>
            {options.map((item) => <option key={item.id} value={item.id}>{item.label} · {formatPrice(item.priceCents, locale)}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-[90px_1fr] items-end gap-4">
          <div>
            <label htmlFor="quantity" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.06em] text-[color:var(--muted)]">{t["shop.quantity"]}</label>
            <input id="quantity" type="number" min={1} max={99} required className={control} value={quantity}
              onChange={(event) => { setQuantity(Number(event.target.value)); setAdded(false); }} />
          </div>
          <button type="submit" className="min-h-[46px] bg-[var(--foreground)] px-4 py-3 text-[13px] font-medium text-[color:var(--background)] hover:opacity-85 focus-visible:outline-1 focus-visible:outline-offset-4">
            {t["shop.add"]} · {formatPrice(option.priceCents * quantity, locale)}
          </button>
        </div>
        <div className="text-[13px] text-[color:var(--muted)]" role="status">
          {added && <>{t["shop.added"]} <Link className="text-[color:var(--foreground)] underline underline-offset-4" href="/warenkorb">{t["shop.viewCart"]}</Link></>}
        </div>
      </form>
      {product.kind === "print" && (
        <div className="mt-6 space-y-3 border-t border-[color:var(--border)] pt-5 text-[13px] leading-[1.7] text-[#aaa9a6]">
          <details>
            <summary className="cursor-pointer text-[color:var(--foreground)]">{t["shop.printDetails"]}</summary>
            <p className="mt-3">{t["shop.printText"]}</p>
          </details>
          <details>
            <summary className="cursor-pointer text-[color:var(--foreground)]">{t["shop.delivery"]}</summary>
            <p className="mt-3">{t["shop.deliveryText"]}</p>
          </details>
        </div>
      )}
    </>
  );
}
