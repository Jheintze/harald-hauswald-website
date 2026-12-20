"use client";

import { useLocale, useTranslations } from "../../i18n/provider";
import { formatPrice } from "../shop/products";
import type { calculateOrder } from "../shop/order-totals";

export function OrderTotals({ order, showTax = false }: { order: ReturnType<typeof calculateOrder>; showTax?: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const money = (cents: number) => formatPrice(cents, locale);
  return (
    <div className="space-y-3 text-[14px]">
      <div className="flex justify-between gap-4"><span>{t["cart.subtotal"]}</span><span>{money(order.subtotalCents)}</span></div>
      <div className="flex justify-between gap-4"><span>{t["cart.shipping"]}</span><span>{money(order.shippingCents)}</span></div>
      {showTax && <div className="space-y-2 text-[12px] text-[color:var(--muted)]">
        <p className="m-0">{t["checkout.tax"]}</p>
        {order.taxes.map((tax) => <div key={tax.rate} className="flex justify-between gap-4"><span>{tax.rate} %</span><span>{money(tax.taxCents)}</span></div>)}
      </div>}
      <div className="flex justify-between gap-4 border-t border-[color:var(--border)] pt-4 text-[17px] text-[color:var(--foreground)]">
        <span>{t["cart.total"]}</span><span>{money(order.totalCents)}</span>
      </div>
      <p className="m-0 text-[12px] text-[color:var(--muted)]">{t["cart.delivery"]}</p>
    </div>
  );
}
