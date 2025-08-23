import { Suspense } from "react"
import { ProductCard } from "@/components/ui/product-card"
import { Filters } from "@/components/ui/filters"
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav"
import { ProductGridSkeleton } from "@/components/ui/loading-skeleton"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SearchBar } from "@/components/ui/search-bar"

interface SearchPageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

// Mock filter groups (same as category page)
const filterGroups = [
  {
    id: "category",
    label: "Category",
    type: "checkbox" as const,
    options: [
      { id: "women", label: "Women", count: 45 },
      { id: "men", label: "Men", count: 32 },
      { id: "kids", label: "Kids", count: 18 },
      { id: "accessories", label: "Accessories", count: 24 },
    ],
  },
  {
    id: "size",
    label: "Size",
    type: "checkbox" as const,
    options: [
      { id: "xs", label: "XS", count: 8 },
      { id: "s", label: "S", count: 15 },
      { id: "m", label: "M", count: 22 },
      { id: "l", label: "L", count: 18 },
      { id: "xl", label: "XL", count: 12 },
    ],
  },
  {
    id: "price",
    label: "Price Range",
    type: "range" as const,
    min: 0,
    max: 2000,
  },
]

// Mock search results
const mockSearchResults = Array.from({ length: 8 }, (_, i) => ({
  id: `search-${i + 1}`,
  title: `Search Result ${i + 1}`,
  slug: `search-result-${i + 1}`,
  description: `Description for search result ${i + 1}`,
  brand: "Iconiq",
  status: "ACTIVE" as const,
  createdAt: new Date(),
  images: [
    {
      id: `search-${i + 1}-1`,
      productId: `search-${i + 1}`,
      url: "/placeholder.svg?height=400&width=300",
      alt: `Search Result ${i + 1}`,
      position: 0,
    },
  ],
  variants: [
    {
      id: `search-${i + 1}-1`,
      productId: `search-${i + 1}`,
      sku: `SEARCH-${i + 1}-001`,
      color: "Black",
      size: "M",
      price: 199.99 + i * 25,
      compareAtPrice: null,
      stock: 5 + i,
      barcode: `search12345${i}`,
    },
  ],
}))

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = (searchParams.q as string) || ""
  const sortBy = (searchParams.sort as string) || "relevance"

  // Parse active filters
  const activeFilters: Record<string, any> = {}
  Object.keys(searchParams).forEach((key) => {
    if (key !== "q" && key !== "sort" && key !== "page") {
      const value = searchParams[key]
      if (Array.isArray(value)) {
        activeFilters[key] = value
      } else if (value) {
        activeFilters[key] = value.includes(",") ? value.split(",") : value
      }
    }
  })

  const handleFilterChange = (filterId: string, value: any) => {
    console.log("Filter changed:", filterId, value)
  }

  const handleClearFilters = () => {
    console.log("Filters cleared")
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <BreadcrumbNav items={[{ label: "Search Results" }]} className="mb-6" />

      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {query ? `Search Results for "${query}"` : "Search Products"}
        </h1>

        {/* Search Bar */}
        <div className="max-w-2xl">
          <SearchBar placeholder="Search for products..." />
        </div>
      </div>

      {query && (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h2 className="font-semibold mb-4">Refine Results</h2>
              <Filters
                filterGroups={filterGroups}
                activeFilters={activeFilters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <div className="text-sm text-gray-600">
                {mockSearchResults.length} results found for "{query}"
              </div>

              {/* Sort Dropdown */}
              <Select value={sortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Most Relevant</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search Results */}
            <Suspense fallback={<ProductGridSkeleton count={8} />}>
              {mockSearchResults.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {mockSearchResults.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-xl font-semibold mb-2">No results found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your search terms or browse our categories</p>
                  <Button variant="outline">Browse All Products</Button>
                </div>
              )}
            </Suspense>

            {/* Load More Button */}
            {mockSearchResults.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Results
                </Button>
              </div>
            )}
          </main>
        </div>
      )}

      {/* No Query State */}
      {!query && (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">What are you looking for?</h2>
          <p className="text-gray-600 mb-8">
            Enter a search term above to find products, or browse our popular categories
          </p>

          {/* Popular Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {["Women", "Men", "Kids", "Accessories"].map((category) => (
              <Button key={category} variant="outline" className="h-12 bg-transparent">
                {category}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export async function generateMetadata({ searchParams }: SearchPageProps) {
  const query = searchParams.q as string

  return {
    title: query ? `Search: ${query} - Iconiqstore` : "Search - Iconiqstore",
    description: query ? `Search results for "${query}" on Iconiqstore` : "Search for fashion products on Iconiqstore",
  }
}
