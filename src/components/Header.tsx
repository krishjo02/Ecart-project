"use client"

import { ShoppingCart } from "lucide-react"
import { useCart } from "../hooks/useCart"

interface HeaderProps {
  currentView: "products" | "cart"
  onViewChange: (view: "products" | "cart") => void
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const { items } = useCart()
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="w-full">
      {/* Colorful Gradient Banner */}
      <div className="bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">E-commerce Cart</h1>
          <p className="text-white/90 text-lg">Shop smart, save big</p>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex gap-4">
            <button
              onClick={() => onViewChange("products")}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                currentView === "products" ? "bg-violet-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => onViewChange("cart")}
              className={`px-6 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                currentView === "cart" ? "bg-violet-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <ShoppingCart size={20} />
              Cart{" "}
              {itemCount > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
