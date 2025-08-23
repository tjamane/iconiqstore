"use client"

import { useCartStore } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface OrderReviewProps {
  shippingData: any
  paymentData: any
  onSubmit: () => void
  onBack: () => void
}

export function OrderReview({ shippingData, paymentData, onSubmit, onBack }: OrderReviewProps) {
  const { items, getTotalPrice } = useCartStore()

  const subtotal = getTotalPrice()
  const shipping = subtotal >= 800 ? 0 : 50
  const total = subtotal + shipping

  return (
    <div className="space-y-6">
      {/* Shipping Information */}
      <Card>
        <CardHeader>
          <CardTitle>Shipping Address</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm space-y-1">
            <p className="font-medium">
              {shippingData.firstName} {shippingData.lastName}
            </p>
            <p>{shippingData.address}</p>
            {shippingData.apartment && <p>{shippingData.apartment}</p>}
            <p>
              {shippingData.city}, {shippingData.postalCode}
            </p>
            <p>{shippingData.country}</p>
            <p>{shippingData.phone}</p>
            <p>{shippingData.email}</p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            {paymentData.method === "card" ? (
              <p>Credit Card ending in {paymentData.cardNumber.slice(-4)}</p>
            ) : (
              <p>PayPal</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle>Order Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex-1">
                  <p className="font-medium">{item.productTitle}</p>
                  <p className="text-sm text-gray-600">
                    {item.color} / {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="font-semibold">NAD {(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>NAD {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `NAD ${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>NAD {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
          Back to Payment
        </Button>
        <Button onClick={onSubmit} className="flex-1">
          Place Order
        </Button>
      </div>
    </div>
  )
}
