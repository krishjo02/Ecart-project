export interface Product {
  id: number
  name: string
  price: number
  description: string
  category: string
  image: string
}

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: string
  name: string
  email: string
  total: number
  date: string
}
