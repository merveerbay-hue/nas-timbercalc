'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ProductSummary = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  family: string;
  materials: string[];
  functions: string[];
  variantId?: string;
  variantTitle?: string;
  price?: number;
  currency?: string;
  tone: string;
  fixture: boolean;
  testBag: boolean;
};

import type { SearchEntry } from '@/lib/search';
export type { SearchEntry };

type BagLine = { productId: string; variantId: string; quantity: number };

type Store = {
  products: ProductSummary[];
  search: SearchEntry[];
  bag: BagLine[];
  wishlist: string[];
  bagOpen: boolean;
  searchOpen: boolean;
  setBagOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToBag: (productId: string, variantId: string) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  removeLine: (variantId: string) => void;
  toggleWishlist: (productId: string) => void;
  checkoutEnabled: boolean;
};

const StoreContext = createContext<Store | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — state stays in memory */
  }
};

export function StoreProvider({ children, products, search, checkoutEnabled }: { children: ReactNode; products: ProductSummary[]; search: SearchEntry[]; checkoutEnabled: boolean }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const allowed = new Set(products.filter((p) => p.testBag).map((p) => p.variantId));
    setBag(read<BagLine[]>('cg-bag', []).filter((line) => allowed.has(line.variantId)));
    setWishlist(read<string[]>('cg-wishlist', []));
    setHydrated(true);
  }, [products]);

  useEffect(() => {
    if (hydrated) write('cg-bag', bag);
  }, [bag, hydrated]);
  useEffect(() => {
    if (hydrated) write('cg-wishlist', wishlist);
  }, [wishlist, hydrated]);

  const addToBag = useCallback(
    (productId: string, variantId: string) => {
      const product = products.find((p) => p.id === productId);
      if (!product?.testBag) return;
      setBag((lines) => {
        const existing = lines.find((l) => l.variantId === variantId);
        return existing
          ? lines.map((l) => (l.variantId === variantId ? { ...l, quantity: Math.min(l.quantity + 1, 10) } : l))
          : [...lines, { productId, variantId, quantity: 1 }];
      });
      setBagOpen(true);
    },
    [products],
  );

  const setQuantity = useCallback((variantId: string, quantity: number) => {
    setBag((lines) => lines.map((l) => (l.variantId === variantId ? { ...l, quantity: Math.max(1, Math.min(quantity, 10)) } : l)));
  }, []);
  const removeLine = useCallback((variantId: string) => setBag((lines) => lines.filter((l) => l.variantId !== variantId)), []);
  const toggleWishlist = useCallback(
    (productId: string) => setWishlist((ids) => (ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId])),
    [],
  );

  const value = useMemo<Store>(
    () => ({ products, search, bag, wishlist, bagOpen, searchOpen, setBagOpen, setSearchOpen, addToBag, setQuantity, removeLine, toggleWishlist, checkoutEnabled }),
    [products, search, bag, wishlist, bagOpen, searchOpen, addToBag, setQuantity, removeLine, toggleWishlist, checkoutEnabled],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = (): Store => {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside StoreProvider');
  return store;
};
