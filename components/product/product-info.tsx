"use client"

import { useState } from "react"
import { Heart, Minus, Plus, ShoppingBag, Truck, RotateCcw, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"

interface Variant {
  id: string
  color: string
  size: string
  price: number
  compareAtPrice: number | null
  stock: number
}

interface Product {
  id: string
  title: string
  description: string
  brand: string
  status: string
  variants: Variant[]
  reviews: {
    average: number
    count: number
  }
}

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState(product.variants[0]?.color || "")
  const [selectedSize, setSelectedSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const { addItem, setIsOpen } = useCartStore()

  const availableColors = Array.from(new Set(product.variants.map((v) => v.color)))

  const availableSizes = product.variants
    .filter((v) => v.color === selectedColor)
    .map((v) => ({ size: v.size, stock: v.stock }))

  const currentVariant = product.variants.find((v) => v.color === selectedColor && v.size === selectedSize)

  const isOutOfStock = !currentVariant || currentVariant.stock === 0
  const isLowStock = currentVariant && currentVariant.stock <= 5 && currentVariant.stock > 0

  const handleAddToCart = () => {
    if (!currentVariant) return

    addItem({
      variantId: currentVariant.id,
      productId: product.id,
      productTitle: product.title,
      variantTitle: `${selectedColor} / ${selectedSize}`,
      price: currentVariant.price,
      compareAtPrice: currentVariant.compareAtPrice || undefined,
      quantity,
      color: selectedColor,
      size: selectedSize,
      stock: currentVariant.stock,
    })

    toast.success(`Added ${product.title} to cart`)

    setIsOpen(true)
  }

  const handleBuyNow = () => {
    if (!currentVariant) return
    console.log("Buy now:", { variantId: currentVariant.id, quantity })
    // TODO: Implement buy now functionality
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-gray-600">{product.brand}</span>
          {product.status === "NEW" && <Badge variant="default">New</Badge>}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold">{product.title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.reviews.average) ? "text-yellow-400" : "text-gray-300"}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-sm text-gray-600">
          {product.reviews.average} ({product.reviews.count} reviews)
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-2xl font-bold">
          NAD {currentVariant?.price.toFixed(2) || product.variants[0]?.price.toFixed(2)}
        </span>
        {currentVariant?.compareAtPrice && (
          <span className="text-lg text-gray-500 line-through">NAD {currentVariant.compareAtPrice.toFixed(2)}</span>
        )}
        {currentVariant?.compareAtPrice && (
          <Badge variant="destructive">
            Save NAD {(currentVariant.compareAtPrice - currentVariant.price).toFixed(2)}
          </Badge>
        )}
      </div>

      <Separator />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">Color: {selectedColor}</span>
        </div>
        <div className="flex gap-2">
          {availableColors.map((color) => (
            <button
              key={color}
              className={`w-8 h-8 rounded-full border-2 ${
                selectedColor === color ? "border-black" : "border-gray-300"
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
              onClick={() => {
                setSelectedColor(color)
                setSelectedSize("") // Reset size when color changes
              }}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">Size: {selectedSize || "Select a size"}</span>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-sm underline">
                Size Guide
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Size Guide</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Find your perfect fit with our size guide.</p>
                <div className="text-sm">
                  <div className="grid grid-cols-3 gap-4 font-medium border-b pb-2">
                    <span>Size</span>
                    <span>Bust</span>
                    <span>Waist</span>
                  </div>
                  {["XS", "S", "M", "L", "XL"].map((size, i) => (
                    <div key={size} className="grid grid-cols-3 gap-4 py-2 border-b">
                      <span>{size}</span>
                      <span>{32 + i * 2}"</span>
                      <span>{24 + i * 2}"</span>
                    </div>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {availableSizes.map(({ size, stock }) => (
            <button
              key={size}
              className={`py-2 px-3 border rounded text-sm font-medium transition-colors ${
                selectedSize === size
                  ? "border-black bg-black text-white"
                  : stock === 0
                    ? "border-gray-200 text-gray-400 cursor-not-allowed"
                    : "border-gray-300 hover:border-black"
              }`}
              onClick={() => setSelectedSize(size)}
              disabled={stock === 0}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {selectedSize && (
        <div className="text-sm">
          {isOutOfStock ? (
            <span className="text-red-600">Out of stock</span>
          ) : isLowStock ? (
            <span className="text-orange-600">Only {currentVariant?.stock} left in stock</span>
          ) : (
            <span className="text-green-600">In stock</span>
          )}
        </div>
      )}

      <div className="space-y-3">
        <span className="font-medium">Quantity</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(quantity + 1)}
              disabled={!currentVariant || quantity >= currentVariant.stock}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-3">
        <Button className="w-full" size="lg" onClick={handleAddToCart} disabled={!selectedSize || isOutOfStock}>
          <ShoppingBag className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
        <Button
          variant="outline"
          className="w-full bg-transparent"
          size="lg"
          onClick={handleBuyNow}
          disabled={!selectedSize || isOutOfStock}
        >
          Buy Now
        </Button>
        <Button variant="ghost" className="w-full" onClick={() => setIsWishlisted(!isWishlisted)}>
          <Heart className={`h-4 w-4 mr-2 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        </Button>
      </div>

      <Separator />

      <div className="space-y-4">
        <div className="flex items-center gap-3 text-sm">
          <Truck className="h-4 w-4" />
          <span>Free shipping on orders over NAD 800</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <RotateCcw className="h-4 w-4" />
          <span>30-day returns & exchanges</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Shield className="h-4 w-4" />
          <span>Secure payment & buyer protection</span>
        </div>
      </div>

      <Separator />

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="description">
          <AccordionTrigger>Description</AccordionTrigger>
          <AccordionContent>
            <p className="text-sm text-gray-600">{product.description}</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="materials">
          <AccordionTrigger>Materials & Care</AccordionTrigger>
          <AccordionContent>
            <div className="text-sm text-gray-600 space-y-2">
              <p>• 95% Cotton, 5% Elastane</p>
              <p>• Machine wash cold</p>
              <p>• Tumble dry low</p>
              <p>• Do not bleach</p>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping">
          <AccordionTrigger>Shipping & Returns</AccordionTrigger>
          <AccordionContent>
            <div className="text-sm text-gray-600 space-y-2">
              <p>• Free standard shipping on orders over NAD 800</p>
              <p>• Express shipping available</p>
              <p>• 30-day return policy</p>
              <p>• Free returns and exchanges</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
