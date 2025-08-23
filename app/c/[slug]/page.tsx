import { Suspense } from "react"
import { notFound } from "next/navigation"
import { ProductCard } from "@/components/ui/product-card"
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav"
import { ProductGridSkeleton } from "@/components/ui/loading-skeleton"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Grid, List } from "lucide-react"
import { getProductsByCategory } from "@/lib/mock-data"

interface CategoryPageProps {
  params: { slug: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

const categories = {
  women: { name: "Women", description: "Discover the latest women's fashion" },
  men: { name: "Men", description: "Elevate your style with our men's collection" },
  kids: { name: "Kids", description: "Trendy styles for the little ones" },
  accessories: { name: "Accessories", description: "Complete your look with our accessories" },
  dresses: { name: "Dresses", description: "Beautiful dresses for every occasion" },
  tops: { name: "Tops", description: "Stylish tops and blouses" },
  bottoms: { name: "Bottoms", description: "Pants, jeans, and skirts" },
}

const filterGroups = [
  // All filter groups removed as requested by user
]

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const category = categories[params.slug as keyof typeof categories]

  if (!category) {
    notFound()
  }

  const mockProducts = getProductsByCategory(params.slug)

  const activeFilters: Record<string, any> = {}
  const sortBy = (searchParams.sort as string) || "newest"
  const viewMode = (searchParams.view as string) || "grid"

  Object.keys(searchParams).forEach((key) => {
    if (key !== "sort" && key !== "view" && key !== "page") {
      const value = searchParams[key]
      if (Array.isArray(value)) {
        activeFilters[key] = value
      } else if (value) {
        activeFilters[key] = value.includes(",") ? value.split(",") : value
      }
    }
  })

  const handleFilterChange = (filterId: string, value: any) => {
    console.log("[v0] Filter changed:", filterId, value)
  }

  const handleClearFilters = () => {
    console.log("[v0] Filters cleared")
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <BreadcrumbNav items={[{ label: category.name }]} className="mb-6" />

      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.description}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <main className="flex-1">
          <div className="flex items-center justify-between mb-6 pb-4 border-b">
            <div className="text-sm text-gray-600">
              Showing {mockProducts.length} of {mockProducts.length} products
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Button variant={viewMode === "grid" ? "default" : "ghost"} size="sm" className="p-2">
                  <Grid className="h-4 w-4" />
                </Button>
                <Button variant={viewMode === "list" ? "default" : "ghost"} size="sm" className="p-2">
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <Select value={sortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Suspense fallback={<ProductGridSkeleton count={12} />}>
            <div
              className={`grid gap-4 ${
                viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
              }`}
            >
              {mockProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </Suspense>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Products
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = categories[params.slug as keyof typeof categories]

  if (!category) {
    return {
      title: "Category Not Found",
    }
  }

  return {
    title: `${category.name} - Iconiqstore`,
    description: category.description,
  }
}
