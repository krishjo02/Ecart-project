"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart } from "@/hooks/use-cart"
import { Plus, Check } from "lucide-react"
import Image from "next/image"

interface Product {
  id: number
  name: string
  price: number
  description: string
  category: string
  image: string
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    description: "High-quality sound with noise cancellation",
    category: "Electronics",
    image: "/wireless-headphones-audio-equipment.jpg",
  },
  {
    id: 2,
    name: "USB-C Cable",
    price: 12.99,
    description: "Fast charging cable, 6ft length",
    category: "Accessories",
    image: "/usb-c-charging-cable.jpg",
  },
  {
    id: 3,
    name: "Phone Stand",
    price: 19.99,
    description: "Adjustable aluminum phone stand",
    category: "Accessories",
    image: "/adjustable-phone-stand.jpg",
  },
  {
    id: 4,
    name: "Portable Charger",
    price: 34.99,
    description: "20000mAh power bank with fast charging",
    category: "Electronics",
    image: "/portable-charger-power-bank.jpg",
  },
  {
    id: 5,
    name: "Screen Protector",
    price: 9.99,
    description: "Tempered glass screen protector pack of 3",
    category: "Protection",
    image: "/tempered-glass-screen-protector.jpg",
  },
  {
    id: 6,
    name: "Phone Case",
    price: 14.99,
    description: "Durable silicone protective case",
    category: "Protection",
    image: "/phone-protective-case-silicone.jpg",
  },
  {
    id: 7,
    name: "Desk Lamp",
    price: 39.99,
    description: "LED desk lamp with adjustable brightness",
    category: "Office",
    image: "/led-desk-lamp-lighting.jpg",
  },
  {
    id: 8,
    name: "Keyboard",
    price: 59.99,
    description: "Mechanical keyboard with RGB lighting",
    category: "Electronics",
    image: "/mechanical-keyboard-rgb-gaming.jpg",
  },
]

interface ProductGridProps {
  onCheckout?: () => void
}

export default function ProductGrid({ onCheckout }: ProductGridProps) {
  const { addToCart, cart } = useCart()
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set())

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    setAddedItems((prev) => new Set(prev).add(product.id))
    setTimeout(() => {
      setAddedItems((prev) => {
        const next = new Set(prev)
        next.delete(product.id)
        return next
      })
    }, 1500)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Featured Products</h2>
        <p className="text-muted-foreground">Discover our collection of quality electronics and accessories</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_PRODUCTS.map((product) => (
          <Card key={product.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader className="pb-0">
              <div className="relative h-40 w-full rounded-md mb-4 overflow-hidden bg-muted">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <CardTitle className="line-clamp-2">{product.name}</CardTitle>
              <CardDescription className="text-primary font-bold text-lg">${product.price.toFixed(2)}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleAddToCart(product)}
                className="w-full"
                variant={addedItems.has(product.id) ? "default" : "outline"}
              >
                {addedItems.has(product.id) ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Added
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
