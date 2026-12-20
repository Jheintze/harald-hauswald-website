"use client";

import Link from "next/link";
import { useState } from "react";
import { addCartItem } from "../shop/cart-store";
import { formatPrice, getOptions, type Product } from "../shop/products";

export function ProductPurchase({ product }: { product: Product }) {
  const options = getOptions(product);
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
            {product.kind === "print" ? "Format und Druckart" : "Ausführung"}
          </label>
          <select id="product-option" className={control} value={optionId} onChange={(event) => { setOptionId(event.target.value); setAdded(false); }}>
            {options.map((item) => <option key={item.id} value={item.id}>{item.label} · {formatPrice(item.price)}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-[90px_1fr] items-end gap-4">
          <div>
            <label htmlFor="quantity" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.06em] text-[color:var(--muted)]">Menge</label>
            <input id="quantity" type="number" min={1} max={99} required className={control} value={quantity}
              onChange={(event) => { setQuantity(Number(event.target.value)); setAdded(false); }} />
          </div>
          <button type="submit" className="min-h-[46px] bg-[var(--foreground)] px-4 py-3 text-[13px] font-medium text-[color:var(--background)] hover:opacity-85 focus-visible:outline-1 focus-visible:outline-offset-4">
            In den Warenkorb · {formatPrice(option.price * quantity)}
          </button>
        </div>
        <div className="text-[13px] text-[color:var(--muted)]" role="status">
          {added && <>Zum Warenkorb hinzugefügt. <Link className="text-[color:var(--foreground)] underline underline-offset-4" href="/warenkorb">Warenkorb ansehen</Link></>}
        </div>
      </form>
      {product.kind === "print" && (
        <div className="mt-6 space-y-3 border-t border-[color:var(--border)] pt-5 text-[13px] leading-[1.7] text-[#aaa9a6]">
          <details>
            <summary className="cursor-pointer text-[color:var(--foreground)]">Druck und Auflage</summary>
            <p className="mt-3">Digital Print: Laserdruck. Labor Print: analog von Hand auf Barytpapier geprintet. 30 × 40 cm ist unlimitiert. Die Formate 40 × 50 cm und 50 × 60 cm sind auf jeweils 20 Fotografien limitiert, signiert und nummeriert.</p>
          </details>
          <details>
            <summary className="cursor-pointer text-[color:var(--foreground)]">Lieferung und weitere Formate</summary>
            <p className="mt-3">Alle Preise zuzüglich 19 % Mehrwertsteuer und Versandkosten. Lieferzeit ca. 14 Tage. Die Prints werden ohne Wasserzeichen geliefert. Weitere Größen auf Anfrage.</p>
          </details>
        </div>
      )}
    </>
  );
}
