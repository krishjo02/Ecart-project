"use client"

import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"
import { getProducts } from "../lib/db"
import type { Product } from "../types"

interface ProductGridProps {
  onCheckout: () => void
}

export default function ProductGrid({ onCheckout }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    getProducts().then(setProducts)
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
