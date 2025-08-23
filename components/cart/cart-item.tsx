"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/cart-store"

interface CartItemProps {
  item: {
    id: string
    variantId: string
    productId: string
    productTitle: string
    variantTitle: string
    price: number
    compareAtPrice?: number
    quantity: number
    image?: string
    color: string
    size: string
    stock: number
  }
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.variantId, newQuantity)
  }

  const handleRemove = () => {
    removeItem(item.variantId)
  }

  return (
    <div className="flex gap-4 p-4 border rounded-lg">
      {/* Product Image */}
      <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
        {item.image ? (
          <Image
            src={item.image || "/placeholder.svg"}
            alt={item.productTitle}
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <div>
            <Link href={`/p/${item.productId}`} className="font-medium hover:underline line-clamp-2">
              {item.productTitle}
            </Link>
            <p className="text-sm text-gray-600 mt-1">
              {item.color} / {item.size}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleRemove} className="text-gray-400 hover:text-red-500">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold">NAD {item.price.toFixed(2)}</span>
            {item.compareAtPrice && (
              <span className="text-sm text-gray-500 line-through">NAD {item.compareAtPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Stock Warning */}
        {item.stock <= 5 && <p className="text-xs text-orange-600 mt-2">Only {item.stock} left in stock</p>}
      </div>
    </div>
  )
}
