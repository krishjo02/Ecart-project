"use client"

import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

interface HeaderProps {
  currentView: "products" | "cart"
  onViewChange: (view: "products" | "cart") => void
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const { cart } = useCart()
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold text-white text-center mb-4">E-commerce Cart</h1>
          <p className="text-white text-center text-sm font-medium">Shop the latest products with ease</p>
        </div>
      </div>

      {/* Navigation bar */}
      <div className="bg-background border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-end">
          <Button
            variant={currentView === "cart" ? "default" : "outline"}
            onClick={() => onViewChange("cart")}
            className="flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cartItemCount})
          </Button>
        </div>
      </div>
    </header>
  )
}
