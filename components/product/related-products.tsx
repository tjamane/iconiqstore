import { ProductCard } from "@/components/ui/product-card"
import { getProducts } from "@/lib/mock-data"

interface RelatedProductsProps {
  currentProductId: string
  categorySlug: string
}

export function RelatedProducts({ currentProductId, categorySlug }: RelatedProductsProps) {
  const allProducts = getProducts()
  const relatedProducts = allProducts
    .filter((product) => product.id !== currentProductId) // Exclude current product
    .slice(0, 4) // Show up to 4 related products

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <div className="border-t pt-16">
      <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
