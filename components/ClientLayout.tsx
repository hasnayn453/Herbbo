"use client";

import Layout from "./layout";
import FloatingWhatsApp from "./FloatingWhatsApp";
import { useState } from "react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <Layout
      cartOpen={cartOpen}
      setCartOpen={setCartOpen}
    >
      {children}
      <FloatingWhatsApp />
    </Layout>
  );
}
