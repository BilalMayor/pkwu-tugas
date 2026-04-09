import { createContext, useContext, useState, ReactNode } from "react";
import { Design } from "@/data/seedData";

interface CartItem {
  design: Design;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (design: Design) => void;
  removeItem: (designId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (design: Design) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.design.id === design.id);
      if (existing) return prev;
      return [...prev, { design, quantity: 1 }];
    });
  };

  const removeItem = (designId: string) => {
    setItems((prev) => prev.filter((i) => i.design.id !== designId));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.length;
  const totalPrice = items.reduce((sum, i) => sum + i.design.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, totalItems, totalPrice, isOpen, setIsOpen }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
