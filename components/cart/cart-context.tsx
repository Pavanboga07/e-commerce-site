"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from "@/lib/constants";

export interface CartItem {
  variantId: string;
  productId: string;
  handle: string;
  title: string;
  image: string;
  color: string;
  colorHex: string;
  size: string;
  priceInr: number;
  quantity: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  paymentMethod: string;
  itemCount: number;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  placedAt: string;
}

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, delta: number) => void;
  clearCart: () => void;
  lastOrder: OrderConfirmation | null;
  placeOrder: (details: {
    customerName: string;
    email: string;
    address: string;
    city: string;
    paymentMethod: string;
  }) => OrderConfirmation;
  clearLastOrder: () => void;
}

const STORAGE_KEY = "kora_essentials_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore invalid storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [items],
  );

  const shippingInr =
    items.length === 0 || subtotalInr >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const totalInr = subtotalInr + shippingInr;

  const addItem = (incoming: Omit<CartItem, "quantity">, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.variantId === incoming.variantId);
      if (existing) {
        return prev.map((i) =>
          i.variantId === incoming.variantId
            ? { ...i, quantity: i.quantity + qty }
            : i,
        );
      }
      return [...prev, { ...incoming, quantity: qty }];
    });
    setLastOrder(null);
    setIsOpen(true);
    toast.success(`Added ${incoming.title} to bag`);
  };

  const removeItem = (variantId: string) => {
    setItems((prev) => prev.filter((i) => i.variantId !== variantId));
  };

  const updateQuantity = (variantId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.variantId === variantId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };

  const clearCart = () => setItems([]);

  const placeOrder: CartContextValue["placeOrder"] = (details) => {
    const orderNumber = `KORA-${Math.floor(10000 + Math.random() * 90000)}`;
    const order: OrderConfirmation = {
      orderNumber,
      customerName: details.customerName.trim(),
      email: details.email.trim(),
      address: details.address.trim(),
      city: details.city.trim(),
      paymentMethod: details.paymentMethod,
      itemCount: totalQuantity,
      subtotalInr,
      shippingInr,
      totalInr,
      placedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setLastOrder(order);
    setItems([]);
    setIsOpen(false);
    return order;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        subtotalInr,
        shippingInr,
        totalInr,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        lastOrder,
        placeOrder,
        clearLastOrder: () => setLastOrder(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
