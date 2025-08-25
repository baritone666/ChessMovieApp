
import React, { createContext, useContext, useMemo, useState } from 'react';
import type { Product } from '../data/products';

type CartItem = { product: Product; qty: number };
type CartContextType = {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  total: number;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (p: Product, qty: number = 1) => {
    setItems(prev => {
      const i = prev.findIndex(ci => ci.product.id === p.id);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + qty };
        return copy;
      }
      return [...prev, { product: p, qty }];
    });
  };

  const remove = (id: string) => setItems(prev => prev.filter(ci => ci.product.id !== id));
  const clear = () => setItems([]);
  const total = useMemo(() => items.reduce((s, ci) => s + ci.product.price * ci.qty, 0), [items]);

  return (
    <CartContext.Provider value={{ items, add, remove, total, clear }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
