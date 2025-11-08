"use client"

import { useState } from "react"
import { useCart } from "../hooks/useCart"
import CartItem from "./CartItem"
import CheckoutModal from "./CheckoutModal"

interface CartViewProps {
  onContinueShopping: () => void
}

export default function CartView({ onContinueShopping }: CartViewProps) {
  const { items, removeItem, updateQuantity, clearCart } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  if (items.length === 0 && !showCheckout) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <button
          onClick={onContinueShopping}
          className="bg-violet-600 text-white px-6 py-3 rounded-lg hover:bg-violet-700 transition"
        >
          Continue Shopping
        </button>
      </section>
    )
  }

  return (
    <section className="max-w-2xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
            onRemove={() => removeItem(item.id)}
          />
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="space-y-2 text-lg">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (10%):</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-xl text-violet-600">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onContinueShopping}
          className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
        >
          Continue Shopping
        </button>
        <button
          onClick={() => setShowCheckout(true)}
          className="flex-1 bg-violet-600 text-white px-6 py-3 rounded-lg hover:bg-violet-700 transition font-semibold"
        >
          Proceed to Checkout
        </button>
      </div>

      {showCheckout && (
        <CheckoutModal
          total={total}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => {
            clearCart()
            setShowCheckout(false)
            onContinueShopping()
          }}
        />
      )}
    </section>
  )
}
