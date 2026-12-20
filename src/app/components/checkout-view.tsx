"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { LocalizedLink, useLocale, useTranslations } from "../../i18n/provider";
import { useCart } from "../shop/cart-store";
import { calculateOrder } from "../shop/order-totals";
import { formatPrice, getOptions } from "../shop/products";
import { OrderTotals } from "./order-totals";

type DeliveryDetails = {
  first: string; last: string; email: string; street: string; postcode: string; city: string;
};
const emptyDetails: DeliveryDetails = { first: "", last: "", email: "", street: "", postcode: "", city: "" };

export function CheckoutView() {
  const t = useTranslations();
  const locale = useLocale();
  const { items } = useCart();
  const order = calculateOrder(items);
  const [details, setDetails] = useState<DeliveryDetails>(emptyDetails);
  const [reviewed, setReviewed] = useState(false);
  const fieldClass = "mt-2 w-full border border-[color:var(--border)] bg-[var(--surface)] px-3 py-3 text-[14px] text-[color:var(--foreground)] focus-visible:outline-1 focus-visible:outline-[color:var(--foreground)]";
  const fields = (names: (keyof DeliveryDetails)[]) => names.map((name) => (
    <label key={name} className="block text-[13px] text-[color:var(--muted)]">
      {t[`checkout.${name}`]}
      <input name={name} className={fieldClass} required type={name === "email" ? "email" : "text"}
        autoComplete={{ first: "given-name", last: "family-name", email: "email", street: "street-address", postcode: "postal-code", city: "address-level2" }[name]}
        inputMode={name === "postcode" ? "numeric" : undefined}
        pattern={name === "postcode" ? "[0-9]{5}" : undefined}
        value={details[name]} onChange={(event) => setDetails({ ...details, [name]: event.target.value })} />
    </label>
  ));

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(70px,10vw,130px)] max-[650px]:px-5">
      <h1 className="m-0 text-[clamp(40px,5vw,68px)] font-[430] leading-[1] tracking-[-0.075em]">{t["checkout.title"]}</h1>
      <LocalizedLink href="/warenkorb" className="mt-4 inline-block text-[13px] text-[color:var(--muted)] underline underline-offset-4">{t["checkout.back"]}</LocalizedLink>
      {!order.lines.length ? <p className="mt-8 text-[15px] text-[color:var(--muted)]">{t["cart.empty"]}</p> : (
        <div className="mt-9 grid grid-cols-[minmax(0,1fr)_minmax(300px,0.75fr)] items-start gap-[clamp(36px,7vw,110px)] max-[850px]:grid-cols-1">
          <section className="border-t border-[color:var(--border)] pt-6">
            {reviewed ? (
              <>
                <h2 className="text-[22px] font-[430]">{t["checkout.reviewTitle"]}</h2>
                <p className="mt-4 whitespace-pre-line text-[15px] leading-[1.8] text-[#aaa9a6]">
                  {[details.first + " " + details.last, details.email, details.street, details.postcode + " " + details.city, t["checkout.germany"]].join("\n")}
                </p>
                <button type="button" onClick={() => setReviewed(false)} className="mt-4 text-[13px] underline underline-offset-4">{t["checkout.edit"]}</button>
                <div className="mt-8 border-t border-[color:var(--border)] pt-5">
                  <button type="button" disabled className="bg-[var(--surface)] px-5 py-3 text-[14px] text-[color:var(--muted)]">{t["checkout.payment"]}</button>
                  <p role="status" className="mt-3 text-[13px] text-[color:var(--muted)]">{t["checkout.unavailable"]}</p>
                </div>
              </>
            ) : (
              <form onSubmit={review} className="space-y-8" onInvalid={(event) => {
                const field = event.target as HTMLInputElement;
                field.setCustomValidity(field.validity.typeMismatch ? t["checkout.invalidEmail"] :
                  field.validity.patternMismatch ? t["checkout.invalidPostcode"] : t["checkout.required"]);
              }} onInput={(event) => (event.target as HTMLInputElement).setCustomValidity("")}>
                <fieldset className="space-y-4">
                  <legend className="mb-4 text-[22px] font-[430]">{t["checkout.customer"]}</legend>
                  <div className="grid grid-cols-2 gap-4 max-[500px]:grid-cols-1">{fields(["first", "last"])}</div>
                  {fields(["email"])}
                </fieldset>
                <fieldset className="space-y-4 border-t border-[color:var(--border)] pt-5">
                  <legend className="pr-3 text-[22px] font-[430]">{t["checkout.address"]}</legend>
                  <p className="text-[13px] text-[color:var(--muted)]">{t["checkout.domestic"]}</p>
                  {fields(["street"])}
                  <div className="grid grid-cols-[minmax(90px,0.4fr)_minmax(0,1fr)] gap-4">{fields(["postcode", "city"])}</div>
                  <label className="block text-[13px] text-[color:var(--muted)]">{t["checkout.country"]}
                    <input className={fieldClass} value={t["checkout.germany"]} readOnly autoComplete="country-name" />
                  </label>
                </fieldset>
                <button type="submit" className="bg-[var(--foreground)] px-5 py-3 text-[14px] font-medium text-[color:var(--background)]">{t["checkout.review"]}</button>
              </form>
            )}
          </section>
          <aside className="border-t border-[color:var(--border)] pt-6 min-[851px]:sticky min-[851px]:top-6">
            <h2 className="mb-5 text-[22px] font-[430]">{t["checkout.summary"]}</h2>
            <div className="mb-6 space-y-4">
              {order.lines.map((line) => {
                const option = getOptions(line.product, locale).find((item) => item.id === line.optionId)!;
                return <article key={`${line.product.slug}:${line.optionId}`} className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 border-b border-[color:var(--border)] pb-4">
                  <div className="relative aspect-square bg-[var(--surface)]">
                    <Image src={line.product.image.src} alt={locale === "en" ? line.product.image.altEn : line.product.image.alt} fill sizes="64px" className="object-contain" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-medium">{locale === "en" ? line.product.titleEn : line.product.title}</h3>
                    <p className="text-[12px] text-[color:var(--muted)]">{option.label} · {t["shop.quantity"]} {line.quantity}</p>
                    <p className="mt-2 text-[12px] text-[color:var(--muted)]">{t["checkout.unit"]} · {formatPrice(line.unitCents, locale)}</p>
                    <p className="text-[13px]">{t["checkout.line"]} · {formatPrice(line.totalCents, locale)}</p>
                  </div>
                </article>;
              })}
            </div>
            <OrderTotals order={order} showTax />
          </aside>
        </div>
      )}
    </main>
  );
}
