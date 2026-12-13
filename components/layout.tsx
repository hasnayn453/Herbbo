"use client";

import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import { CartProvider } from "./CartContext";

export default function Layout({
  children,
  cartOpen,
  setCartOpen,
}: {
  children: React.ReactNode;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}) {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-accent">
        <Header onCartToggle={setCartOpen} />
        <AnnouncementBar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  );
}
