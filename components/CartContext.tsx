"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  image: string;
  price: number;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addedItemId: string | null;
};

type CartAction =
  | { type: "ADD"; item: Omit<CartItem, "qty"> }
  | { type: "REMOVE"; id: string }
  | { type: "INCREMENT"; id: string }
  | { type: "DECREMENT"; id: string }
  | { type: "CLEAR" }
  | { type: "SET_ADDED_ITEM"; id: string | null };

const loadCart = (): CartState => {
  if (typeof window === "undefined") return { items: [], addedItemId: null };
  try {
    const raw = localStorage.getItem("herbbo_cart");
    return raw ? JSON.parse(raw) : { items: [], addedItemId: null };
  } catch {
    return { items: [], addedItemId: null };
  }
};

const saveCart = (state: CartState) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("herbbo_cart", JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.id === action.item.id);
      return {
        ...state,
        addedItemId: action.item.id,
        items: existing
          ? state.items.map((i) =>
              i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
            )
          : [...state.items, { ...action.item, qty: 1 }],
      };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case "INCREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, qty: i.qty + 1 } : i
        ),
      };
    case "DECREMENT":
      return {
        ...state,
        items: state.items
          .map((i) => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i))
          .filter((i) => i.qty > 0),
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "SET_ADDED_ITEM":
      return { ...state, addedItemId: action.id };
    default:
      return state;
  }
}

const CartContext = createContext<{
  state: CartState;
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clear: () => void;
  itemCount: number;
  subtotal: number;
  addedItemId: string | null;
} | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, loadCart());

  useEffect(() => {
    saveCart(state);
  }, [state]);

  // Auto-clear the "just added" confirmation after 1 second
  useEffect(() => {
    if (!state.addedItemId) return;
    const timer = setTimeout(() => {
      dispatch({ type: "SET_ADDED_ITEM", id: null });
    }, 1000);
    return () => clearTimeout(timer);
  }, [state.addedItemId]);

  const itemCount = state.items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.items.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  const add = (item: Omit<CartItem, "qty">) => dispatch({ type: "ADD", item });
  const remove = (id: string) => dispatch({ type: "REMOVE", id });
  const increment = (id: string) => dispatch({ type: "INCREMENT", id });
  const decrement = (id: string) => dispatch({ type: "DECREMENT", id });
  const clear = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider
      value={{
        state,
        add,
        remove,
        increment,
        decrement,
        clear,
        itemCount,
        subtotal,
        addedItemId: state.addedItemId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
