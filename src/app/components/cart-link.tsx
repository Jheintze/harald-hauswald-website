"use client";

import Link from "next/link";
import { useCart } from "../shop/cart-store";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/warenkorb" aria-label={`Warenkorb, ${count} Artikel`}
      className="relative inline-flex size-9 shrink-0 items-center justify-center text-[color:var(--foreground)] hover:text-[color:var(--muted)] focus-visible:outline-1 focus-visible:outline-offset-2">
      <svg width="19" height="21" viewBox="0 0 20 22" fill="none" aria-hidden="true">
        <path d="M3 7h14l1 13H2L3 7Z" stroke="currentColor" strokeWidth="1.25" />
        <path d="M7 8V5a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.25" />
      </svg>
      {count > 0 && <span className="absolute -top-1 -right-1 min-w-4 bg-[var(--foreground)] px-1 text-center font-mono text-[9px] leading-4 text-[var(--background)]">{count}</span>}
    </Link>
  );
}
