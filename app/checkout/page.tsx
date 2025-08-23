"use client"

import { useState } from "react"
import { useCartStore } from "@/lib/cart-store"
import { CheckoutSteps } from "@/components/checkout/checkout-steps"
import { ShippingForm } from "@/components/checkout/shipping-form"
import { PaymentForm } from "@/components/checkout/payment-form"
import { OrderReview } from "@/components/checkout/order-review"
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"
import Link from "next/link"

export default function CheckoutPage() {
  const { items, getTotalPrice } = useCartStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [shippingData, setShippingData] = useState<any>(null)
  const [paymentData, setPaymentData] = useState<any>(null)

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Add some items to your cart before checking out.</p>
          <Button asChild>
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleShippingSubmit = (data: any) => {
    setShippingData(data)
    setCurrentStep(2)
  }

  const handlePaymentSubmit = (data: any) => {
    setPaymentData(data)
    setCurrentStep(3)
  }

  const handleOrderSubmit = async () => {
    // TODO: Process order
    console.log("Processing order:", { shippingData, paymentData, items })
    // Redirect to confirmation page
    window.location.href = "/checkout/confirmation"
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <BreadcrumbNav items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} className="mb-6" />

      <h1 className="text-2xl md:text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          <CheckoutSteps currentStep={currentStep} />

          {currentStep === 1 && <ShippingForm onSubmit={handleShippingSubmit} />}
          {currentStep === 2 && <PaymentForm onSubmit={handlePaymentSubmit} onBack={() => setCurrentStep(1)} />}
          {currentStep === 3 && (
            <OrderReview
              shippingData={shippingData}
              paymentData={paymentData}
              onSubmit={handleOrderSubmit}
              onBack={() => setCurrentStep(2)}
            />
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                      {item.image && (
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.productTitle}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.productTitle}</p>
                      <p className="text-xs text-gray-600">
                        {item.color} / {item.size} × {item.quantity}
                      </p>
                      <p className="text-sm font-semibold">NAD {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>NAD {getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>{getTotalPrice() >= 800 ? "Free" : "NAD 50.00"}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>NAD {(getTotalPrice() + (getTotalPrice() >= 800 ? 0 : 50)).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
