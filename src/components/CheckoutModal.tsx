"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { saveOrder } from "../lib/db"
import type { Order } from "../types"

interface CheckoutModalProps {
  total: number
  onClose: () => void
  onSuccess: () => void
}

export default function CheckoutModal({ total, onClose, onSuccess }: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    card: "",
  })
  const [receipt, setReceipt] = useState<Order | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      total,
      date: new Date().toISOString(),
    }

    await saveOrder(order)
    setReceipt(order)
  }

  if (receipt) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-green-600 mb-2">Order Confirmed!</h2>
            <p className="text-gray-600">Thank you for your purchase</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-3">
            <div>
              <span className="text-gray-600">Order ID:</span>{" "}
              <span className="font-mono font-semibold">{receipt.id}</span>
            </div>
            <div>
              <span className="text-gray-600">Name:</span> <span className="font-semibold">{receipt.name}</span>
            </div>
            <div>
              <span className="text-gray-600">Email:</span> <span className="font-semibold">{receipt.email}</span>
            </div>
            <div className="border-t pt-3 text-lg">
              <span className="text-gray-600">Total:</span>{" "}
              <span className="font-bold text-violet-600">${receipt.total.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-gray-600">Date:</span>{" "}
              <span className="text-sm">{new Date(receipt.date).toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={onSuccess}
            className="w-full bg-violet-600 text-white py-3 rounded-lg hover:bg-violet-700 transition font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Checkout</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Card Number</label>
            <input
              type="text"
              required
              value={formData.card}
              onChange={(e) => setFormData({ ...formData, card: e.target.value.replace(/\D/g, "").slice(0, 16) })}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="1234 5678 9012 3456"
              maxLength={16}
            />
          </div>

          <div className="bg-gray-100 p-3 rounded-lg">
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="text-violet-600">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-violet-600 text-white py-3 rounded-lg hover:bg-violet-700 transition font-semibold"
          >
            Complete Purchase
          </button>
        </form>
      </div>
    </div>
  )
}
