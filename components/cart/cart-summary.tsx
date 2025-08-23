"use client"

import { useState } from "react"
import { useCartStore } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag } from "lucide-react"
import Link from "next/link"

export function CartSummary() {
  const { items, getTotalPrice } = useCartStore()
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null)

  const subtotal = getTotalPrice()
  const shipping = subtotal >= 800 ? 0 : 50 // Free shipping over NAD 800
  const discount = appliedPromo ? appliedPromo.discount : 0
  const total = subtotal + shipping - discount

  const handleApplyPromo = () => {
    // Mock promo code validation
    if (promoCode.toUpperCase() === "SAVE10") {
      setAppliedPromo({ code: promoCode, discount: subtotal * 0.1 })
      setPromoCode("")
    } else if (promoCode.toUpperCase() === "WELCOME20") {
      setAppliedPromo({ code: promoCode, discount: subtotal * 0.2 })
      setPromoCode("")
    } else {
      alert("Invalid promo code")
    }
  }

  const handleRemovePromo = () => {
    setAppliedPromo(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Promo Code */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <Input
              placeholder="Promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" onClick={handleApplyPromo} disabled={!promoCode.trim()}>
              Apply
            </Button>
          </div>
          {appliedPromo && (
            <div className="flex items-center justify-between text-sm bg-green-50 p-2 rounded">
              <div className="flex items-center gap-1">
                <Tag className="h-3 w-3" />
                <span>{appliedPromo.code}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleRemovePromo} className="h-auto p-1 text-xs">
                Remove
              </Button>
            </div>
          )}
        </div>

        <Separator />

        {/* Price Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal ({items.length} items)</span>
            <span>NAD {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `NAD ${shipping.toFixed(2)}`}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount ({appliedPromo?.code})</span>
              <span>-NAD {discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>NAD {total.toFixed(2)}</span>
        </div>

        {/* Free Shipping Message */}
        {shipping > 0 && (
          <p className="text-xs text-gray-600">Add NAD {(800 - subtotal).toFixed(2)} more for free shipping</p>
        )}

        {/* Checkout Button */}
        <Button className="w-full" size="lg" asChild>
          <Link href="/checkout">Proceed to Checkout</Link>
        </Button>

        {/* Continue Shopping */}
        <Button variant="outline" className="w-full bg-transparent" asChild>
          <Link href="/">Continue Shopping</Link>
        </Button>

        {/* Payment Methods */}
        <div className="text-center pt-4">
          <p className="text-xs text-gray-600 mb-2">We accept:</p>
          <div className="flex justify-center gap-2">
            {["Visa", "Mastercard", "PayPal"].map((method) => (
              <div key={method} className="bg-gray-100 px-2 py-1 rounded text-xs">
                {method}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
