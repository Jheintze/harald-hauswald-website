import { findProduct, getOptions, type Product } from "./products";
import { SHIPPING_CENTS, VAT_RATES } from "./pricing";

export type OrderItem = { productSlug: string; optionId: string; quantity: number };
export type OrderLine = {
  product: Product;
  optionId: string;
  quantity: number;
  unitCents: number;
  totalCents: number;
};
export type TaxGroup = { rate: number; goodsCents: number; shippingCents: number; taxCents: number };

// Allocate the single gross shipping charge by gross merchandise value.
// Largest remainders receive the spare cents, so the allocations sum exactly.
export function calculateOrder(items: OrderItem[]) {
  const lines: OrderLine[] = [];
  const goodsByRate = new Map<number, number>();
  for (const item of items) {
    const product = findProduct(item.productSlug);
    const option = product && getOptions(product).find((entry) => entry.id === item.optionId);
    if (!product || !option || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) continue;
    const totalCents = option.priceCents * item.quantity;
    lines.push({ product, optionId: item.optionId, quantity: item.quantity, unitCents: option.priceCents, totalCents });
    const rate = VAT_RATES[product.kind];
    goodsByRate.set(rate, (goodsByRate.get(rate) ?? 0) + totalCents);
  }
  const subtotalCents = lines.reduce((sum, line) => sum + line.totalCents, 0);
  const shippingCents = subtotalCents ? SHIPPING_CENTS : 0;
  const allocations = Array.from(goodsByRate, ([rate, goodsCents]) => {
    const numerator = shippingCents * goodsCents;
    return { rate, goodsCents, shippingCents: Math.floor(numerator / subtotalCents), remainder: numerator % subtotalCents };
  });
  let remaining = shippingCents - allocations.reduce((sum, group) => sum + group.shippingCents, 0);
  for (const group of [...allocations].sort((a, b) => b.remainder - a.remainder || b.rate - a.rate)) {
    if (remaining <= 0) break;
    group.shippingCents++;
    remaining--;
  }
  const taxes: TaxGroup[] = allocations.sort((a, b) => b.rate - a.rate).map(({ rate, goodsCents, shippingCents }) => {
    const gross = goodsCents + shippingCents;
    const denominator = 100 + rate;
    // Round the included tax once per rate group, to the nearest cent.
    const taxCents = Math.floor((2 * gross * rate + denominator) / (2 * denominator));
    return { rate, goodsCents, shippingCents, taxCents };
  });
  return { lines, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents, taxes };
}
