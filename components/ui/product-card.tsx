"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Heart, ShoppingBag } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/cart-store"
import { useToast } from "@/hooks/use-toast"
import type { Product, ProductImage, Variant } from "@/types"

interface ProductCardProps {
  product: Product & {
    images: ProductImage[]
    variants: Variant[]
  }
  className?: string
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCartStore()
  const { toast } = useToast()

  const primaryImage = product.images.find((img) => img.position === 0) || product.images[0]
  const hoverImage = product.images.find((img) => img.position === 1) || product.images[1]

  const minPrice = Math.min(...product.variants.map((v) => v.price))
  const maxPrice = Math.max(...product.variants.map((v) => v.price))
  const hasDiscount = product.variants.some((v) => v.compareAtPrice && v.compareAtPrice > v.price)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()

    const defaultVariant = product.variants.find((v) => v.stock > 0) || product.variants[0]

    if (!defaultVariant) {
      toast({
        title: "Out of Stock",
        description: "This product is currently out of stock.",
        variant: "destructive",
      })
      return
    }

    if (defaultVariant.stock === 0) {
      toast({
        title: "Out of Stock",
        description: "This variant is currently out of stock.",
        variant: "destructive",
      })
      return
    }

    addItem({
      variantId: defaultVariant.id,
      productId: product.id,
      productTitle: product.title,
      variantTitle: `${defaultVariant.color} / ${defaultVariant.size}`,
      price: defaultVariant.price,
      compareAtPrice: defaultVariant.compareAtPrice,
      quantity: 1,
      image: primaryImage?.url,
      color: defaultVariant.color,
      size: defaultVariant.size,
      stock: defaultVariant.stock,
    })

    toast({
      title: "Added to Cart",
      description: `${product.title} has been added to your cart.`,
    })
  }

  return (
    <Card
      className={`group relative overflow-hidden border-0 shadow-none bg-transparent p-0 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/p/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <Image
            src={primaryImage?.url || "/placeholder.svg?height=400&width=300"}
            alt={primaryImage?.alt || product.title}
            fill
            className={`object-cover transition-opacity duration-300 ${
              isHovered && hoverImage ? "opacity-0" : "opacity-100"
            }`}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />

          {hoverImage && (
            <Image
              src={hoverImage.url || "/placeholder.svg"}
              alt={hoverImage.alt || product.title}
              fill
              className={`object-cover transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          )}

          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.status === "NEW" && (
              <Badge variant="default" className="bg-black text-white">
                New
              </Badge>
            )}
            {hasDiscount && <Badge variant="destructive">Sale</Badge>}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-white/80 hover:bg-white"
            onClick={(e) => {
              e.preventDefault()
              setIsWishlisted(!isWishlisted)
            }}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
            <span className="sr-only">Add to wishlist</span>
          </Button>

          <div
            className={`absolute bottom-2 left-2 right-2 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <Button className="w-full bg-black text-white hover:bg-gray-800" onClick={handleQuickAdd}>
              <ShoppingBag className="h-4 w-4 mr-2" />
              Quick Add
            </Button>
          </div>
        </div>
      </Link>

      <div className="p-3 space-y-1">
        <Link href={`/p/${product.slug}`}>
          <h3 className="font-medium text-sm line-clamp-2 hover:underline">{product.title}</h3>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">
            {minPrice === maxPrice
              ? `NAD ${minPrice.toFixed(2)}`
              : `NAD ${minPrice.toFixed(2)} - ${maxPrice.toFixed(2)}`}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-500 line-through">
              NAD {Math.min(...product.variants.map((v) => v.compareAtPrice || v.price)).toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex gap-1 mt-2">
          {Array.from(new Set(product.variants.map((v) => v.color)))
            .slice(0, 4)
            .map((color, index) => (
              <div
                key={color}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          {Array.from(new Set(product.variants.map((v) => v.color))).length > 4 && (
            <span className="text-xs text-gray-500 ml-1">
              +{Array.from(new Set(product.variants.map((v) => v.color))).length - 4}
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}
