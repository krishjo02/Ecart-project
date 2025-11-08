"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useCart } from "@/hooks/use-cart"
import { Check, X } from "lucide-react"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  total: number
}

export default function CheckoutModal({ isOpen, onClose, total }: CheckoutModalProps) {
  const { cart, clearCart } = useCart()
  const [formData, setFormData] = useState({ name: "", email: "", cardNumber: "" })
  const [submitted, setSubmitted] = useState(false)
  const [receipt, setReceipt] = useState<any>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.cardNumber) {
      const receiptData = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        name: formData.name,
        email: formData.email,
        items: cart,
        total: total,
        timestamp: new Date().toLocaleString(),
        status: "Completed",
      }
      setReceipt(receiptData)
      setSubmitted(true)
      clearCart()
    }
  }

  const handleClose = () => {
    onClose()
    setSubmitted(false)
    setReceipt(null)
    setFormData({ name: "", email: "", cardNumber: "" })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        {!submitted ? (
          <>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Checkout</CardTitle>
                <CardDescription>Complete your purchase</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={handleClose}>
                <X className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <Input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Card Number</label>
                  <Input
                    type="text"
                    required
                    placeholder="4111 1111 1111 1111"
                    maxLength={19}
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Mock payment - no real charges</p>
                </div>

                <div className="bg-muted p-4 rounded-md">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Complete Purchase
                </Button>
              </form>
            </CardContent>
          </>
        ) : (
          <div className="p-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="bg-green-100 dark:bg-green-900/20 rounded-full p-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
            <p className="text-muted-foreground mb-6">Thank you for your purchase</p>

            <div className="bg-muted p-4 rounded-md text-left space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID:</span>
                <span className="font-mono font-bold">{receipt?.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span>{receipt?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="text-sm">{receipt?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Items:</span>
                <span>{receipt?.items?.length}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>${receipt?.total?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="text-sm">{receipt?.timestamp}</span>
              </div>
            </div>

            <Button onClick={handleClose} className="w-full" size="lg">
              Back to Store
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
