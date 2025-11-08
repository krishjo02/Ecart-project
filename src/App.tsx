"use client"

import { useState, useEffect } from "react"
import ProductGrid from "./components/ProductGrid"
import CartView from "./components/CartView"
import Header from "./components/Header"
import { initializeDB } from "./lib/db"
import "./App.css"

export default function App() {
  const [currentView, setCurrentView] = useState<"products" | "cart">("products")
  const [dbReady, setDbReady] = useState(false)

  useEffect(() => {
    initializeDB().then(() => setDbReady(true))
  }, [])

  if (!dbReady) {
    return <div className="flex items-center justify-center h-screen text-lg">Loading...</div>
  }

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
