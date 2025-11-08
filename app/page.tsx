"use client"

import { useState } from "react"
import ProductGrid from "@/components/product-grid"
import CartView from "@/components/cart-view"
import Header from "@/components/header"

export default function Home() {
  const [currentView, setCurrentView] = useState<"products" | "cart">("products")

  return (
    <main className="min-h-screen bg-background">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      {currentView === "products" ? (
        <ProductGrid onCheckout={() => setCurrentView("cart")} />
      ) : (
        <CartView onContinueShopping={() => setCurrentView("products")} />
      )}
    </main>
  )
}
