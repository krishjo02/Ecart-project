"use client"

import { Trash2, Minus, Plus } from "lucide-react"
import type { CartItem as CartItemType } from "../types"

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="flex items-center gap-4 py-4 border-b last:border-b-0">
      <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-20 h-20 object-cover rounded" />
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-600">${item.price.toFixed(2)} each</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => item.quantity > 1 && onUpdateQuantity(item.quantity - 1)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <Minus size={18} />
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button onClick={() => onUpdateQuantity(item.quantity + 1)} className="p-1 hover:bg-gray-100 rounded">
          <Plus size={18} />
        </button>
      </div>
      <span className="font-semibold min-w-20 text-right">${(item.price * item.quantity).toFixed(2)}</span>
      <button onClick={onRemove} className="p-2 text-red-600 hover:bg-red-50 rounded transition">
        <Trash2 size={18} />
      </button>
    </div>
  )
}
