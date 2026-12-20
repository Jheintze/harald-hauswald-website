"use client";

import { useMemo, useSyncExternalStore } from "react";
import { findProduct, getOptions } from "./products";

export type CartItem = { productSlug: string; optionId: string; quantity: number };

const storageKey = "hauswald-cart-v1";
const empty = "[]";
let memory = empty;
let storageUnavailable = false;
const listeners = new Set<() => void>();

function snapshot() {
  if (storageUnavailable) return memory;
  try {
    return window.localStorage.getItem(storageKey) ?? empty;
  } catch {
    storageUnavailable = true;
    return memory;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function parseItems(raw: string): CartItem[] {
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter((item): item is CartItem => {
      if (!item || typeof item !== "object") return false;
      const product = typeof item.productSlug === "string" && findProduct(item.productSlug);
      return Boolean(product && getOptions(product).some((option) => option.id === item.optionId) &&
        Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99);
    });
  } catch {
    return [];
  }
}

function update(change: (items: CartItem[]) => CartItem[]) {
  const items = change(parseItems(snapshot()));
  memory = JSON.stringify(items);
  try {
    window.localStorage.setItem(storageKey, memory);
  } catch {
    // Keep the cart usable in memory when storage is unavailable.
    storageUnavailable = true;
  }
  listeners.forEach((listener) => listener());
}

export function addCartItem(productSlug: string, optionId: string, quantity: number) {
  const product = findProduct(productSlug);
  if (!product || !getOptions(product).some((option) => option.id === optionId)) return;
  if (!Number.isSafeInteger(quantity) || quantity < 1) return;
  update((items) => {
    const existing = items.find((item) => item.productSlug === productSlug && item.optionId === optionId);
    return existing
      ? items.map((item) => item === existing ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item)
      : [...items, { productSlug, optionId, quantity: Math.min(99, quantity) }];
  });
}

export function setCartQuantity(productSlug: string, optionId: string, quantity: number) {
  if (!Number.isSafeInteger(quantity)) return;
  update((items) => quantity <= 0
    ? items.filter((item) => item.productSlug !== productSlug || item.optionId !== optionId)
    : items.map((item) => item.productSlug === productSlug && item.optionId === optionId
      ? { ...item, quantity: Math.min(99, quantity) } : item));
}

export function useCart() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => empty);
  const items = useMemo(() => parseItems(raw), [raw]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return { items, count };
}
