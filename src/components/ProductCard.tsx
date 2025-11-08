"use client"

import { Plus } from "lucide-react"
import { useCart } from "../hooks/useCart"
import type { Product } from "../types"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-gray-800">{product.name}</h3>
          <span className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded">{product.category}</span>
        </div>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-violet-600">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addItem(product)}
            className="bg-violet-600 text-white p-2 rounded-lg hover:bg-violet-700 transition flex items-center gap-1"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
