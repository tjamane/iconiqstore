import { Suspense } from "react"
import { ProductCard } from "@/components/ui/product-card"
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav"
import { ProductGridSkeleton } from "@/components/ui/loading-skeleton"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getProductsByCategory } from "@/lib/mock-data"

function getSaleProducts() {
  const womenProducts = getProductsByCategory("women")
  const menProducts = getProductsByCategory("men")

  // Mix products from both categories and add sale pricing
  const mixedProducts = [...womenProducts.slice(0, 6), ...menProducts.slice(0, 6)]

  return mixedProducts.map((product) => ({
    ...product,
    variants: product.variants.map((variant) => ({
      ...variant,
      compareAtPrice: variant.price + 100, // Add compare at price for sale effect
      price: variant.price * 0.8, // 20% discount
    })),
  }))
}

const saleProducts = getSaleProducts()

interface SalePageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

export default function SalePage({ searchParams }: SalePageProps) {
  const sortBy = (searchParams.sort as string) || "discount"

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <BreadcrumbNav items={[{ label: "Sale" }]} className="mb-6" />

      {/* Header */}
      <div className="mb-8 text-center">
        <Badge variant="destructive" className="mb-4">
          Limited Time Offer
        </Badge>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Up to 50% Off Sale</h1>
        <p className="text-gray-600">Don't miss out on these amazing deals</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b">
        <div className="text-sm text-gray-600">{saleProducts.length} items on sale</div>

        {/* Sort Dropdown */}
        <Select value={sortBy}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="discount">Highest Discount</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      <Suspense fallback={<ProductGridSkeleton count={20} />}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {saleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Suspense>

      {/* Load More Button */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Load More Sale Items
        </Button>
      </div>
    </div>
  )
}

export const metadata = {
  title: "Sale - Up to 50% Off - Iconiqstore",
  description: "Shop the biggest sale of the season with up to 50% off on fashion items at Iconiqstore",
}
