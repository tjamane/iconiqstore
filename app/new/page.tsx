import { Suspense } from "react"
import { ProductCard } from "@/components/ui/product-card"
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav"
import { ProductGridSkeleton } from "@/components/ui/loading-skeleton"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock new arrivals products
const newArrivals = Array.from({ length: 16 }, (_, i) => ({
  id: `new-${i + 1}`,
  title: `New Arrival ${i + 1}`,
  slug: `new-arrival-${i + 1}`,
  description: `Latest fashion item ${i + 1}`,
  brand: "Iconiq",
  status: "NEW" as const,
  createdAt: new Date(),
  images: [
    {
      id: `new-${i + 1}-1`,
      productId: `new-${i + 1}`,
      url: "/placeholder.svg?height=400&width=300",
      alt: `New Arrival ${i + 1}`,
      position: 0,
    },
    {
      id: `new-${i + 1}-2`,
      productId: `new-${i + 1}`,
      url: "/placeholder.svg?height=400&width=300",
      alt: `New Arrival ${i + 1} hover`,
      position: 1,
    },
  ],
  variants: [
    {
      id: `new-${i + 1}-1`,
      productId: `new-${i + 1}`,
      sku: `NEW-${i + 1}-001`,
      color: ["Black", "White", "Red", "Blue", "Green"][i % 5],
      size: ["XS", "S", "M", "L", "XL"][i % 5],
      price: 399.99 + i * 100,
      compareAtPrice: null,
      stock: 15 + i,
      barcode: `new12345${i}`,
    },
  ],
}))

interface NewArrivalsPageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

export default function NewArrivalsPage({ searchParams }: NewArrivalsPageProps) {
  const sortBy = (searchParams.sort as string) || "newest"

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <BreadcrumbNav items={[{ label: "New Arrivals" }]} className="mb-6" />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">New Arrivals</h1>
        <p className="text-gray-600">Discover the latest fashion trends and styles</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b">
        <div className="text-sm text-gray-600">Showing {newArrivals.length} new products</div>

        {/* Sort Dropdown */}
        <Select value={sortBy}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="popular">Most Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      <Suspense fallback={<ProductGridSkeleton count={16} />}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Suspense>

      {/* Load More Button */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Load More New Arrivals
        </Button>
      </div>
    </div>
  )
}

export const metadata = {
  title: "New Arrivals - Iconiqstore",
  description: "Discover the latest fashion trends and new arrivals at Iconiqstore",
}
