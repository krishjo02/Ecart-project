import type { Product, Order } from "../types"

// Mock database - stored in memory and localStorage
const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    description: "Premium noise-canceling wireless headphones",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "USB-C Charging Cable",
    price: 12.99,
    description: "Fast charging USB-C cable for all devices",
    category: "Cables",
    image: "https://images.unsplash.com/photo-1633324825788-8c5c8bd30ffc?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Phone Stand",
    price: 24.99,
    description: "Adjustable phone stand for desk and work",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c3014915a?w=300&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Portable Charger",
    price: 49.99,
    description: "20000mAh portable power bank for all devices",
    category: "Power",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Screen Protector",
    price: 9.99,
    description: "Tempered glass screen protector with installation kit",
    category: "Protection",
    image: "https://images.unsplash.com/photo-1609034227505-5876f6aa4e90?w=300&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Phone Case",
    price: 19.99,
    description: "Protective silicone phone case in multiple colors",
    category: "Protection",
    image: "https://images.unsplash.com/photo-1623437689252-69a2e5b5c4df?w=300&h=300&fit=crop",
  },
  {
    id: 7,
    name: "LED Desk Lamp",
    price: 39.99,
    description: "Adjustable LED desk lamp with USB charging",
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1565636192335-14c46fa1120f?w=300&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    price: 129.99,
    description: "RGB mechanical keyboard for gaming and typing",
    category: "Input",
    image: "https://images.unsplash.com/photo-1587829191301-46e158d54f1d?w=300&h=300&fit=crop",
  },
]

let orders: Order[] = []

export async function initializeDB() {
  // Load data from localStorage if available
  const savedOrders = localStorage.getItem("orders")
  if (savedOrders) {
    orders = JSON.parse(savedOrders)
  }
  return Promise.resolve()
}

export async function getProducts(): Promise<Product[]> {
  return Promise.resolve(products)
}

export async function saveOrder(order: Order): Promise<void> {
  orders.push(order)
  localStorage.setItem("orders", JSON.stringify(orders))
  return Promise.resolve()
}

export async function getOrders(): Promise<Order[]> {
  return Promise.resolve(orders)
}
