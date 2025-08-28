"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imgUrl?: string;
  phoneNumber?: string;
};

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  toggleCartModal: () => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  // Initialize from localStorage on client
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      if (typeof window === "undefined") return [];
      const raw = localStorage.getItem("cart_items");
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch (err) {
      // If anything goes wrong parsing localStorage, log and return empty cart
      console.error("Failed to read cart_items from localStorage:", err);
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  const toggleCartModal = () => setIsOpen((s) => !s);

  const addItem = (
    item: Omit<CartItem, "quantity"> & { quantity?: number }
  ) => {
    setItems((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) {
        return prev.map((p) =>
          p.id === item.id
            ? { ...p, quantity: p.quantity + (item.quantity || 1) }
            : p
        );
      }
      return [...prev, { ...item, quantity: item.quantity ?? 1 }];
    });
  };

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((p) => p.id !== id));

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, quantity } : p)));
  };

  // Persist cart to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem("cart_items", JSON.stringify(items));
    } catch {
      // ignore (localStorage may be unavailable in some environments)
    }
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        toggleCartModal,
        addItem,
        removeItem,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartStore = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartStore must be used within CartProvider");
  return ctx;
};
