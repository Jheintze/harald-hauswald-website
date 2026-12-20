export const SHIPPING_CENTS = 599;

export const printVariants = [
  { id: "30-digital", format: "30 × 40 cm", type: "Digital Print", priceCents: 50000, edition: null },
  { id: "30-labor", format: "30 × 40 cm", type: "Labor Print", priceCents: 75000, edition: null },
  { id: "40-digital", format: "40 × 50 cm", type: "Digital Print", priceCents: 200000, edition: 20 },
  { id: "40-labor", format: "40 × 50 cm", type: "Labor Print", priceCents: 250000, edition: 20 },
  { id: "50-digital", format: "50 × 60 cm", type: "Digital Print", priceCents: 300000, edition: 20 },
  { id: "50-labor", format: "50 × 60 cm", type: "Labor Print", priceCents: 350000, edition: 20 },
] as const;

export const bookVariants = [
  { id: "unsigned", priceCents: 3900 },
  { id: "signed", priceCents: 4900 },
] as const;

// Working classifications for review by the seller's tax adviser.
export const VAT_RATES = { print: 19, book: 7 } as const;
