import { Suspense } from "react"
import { notFound } from "next/navigation"
import { ProductGallery } from "@/components/product/product-gallery"
import { ProductInfo } from "@/components/product/product-info"
import { ProductReviews } from "@/components/product/product-reviews"
import { RelatedProducts } from "@/components/product/related-products"
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav"
import { Skeleton } from "@/components/ui/loading-skeleton"
import { getProductBySlug } from "@/lib/mock-data"

interface ProductPageProps {
  params: { slug: string }
}

async function getProduct(slug: string) {
  return getProductBySlug(slug)
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug)

  if (!product) {
    notFound()
  }

  const primaryCategory = product.categories[0]
  const breadcrumbItems = [
    { label: primaryCategory.name, href: `/c/${primaryCategory.slug}` },
    { label: product.title },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <BreadcrumbNav items={breadcrumbItems} className="mb-6" />

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
        {/* Product Gallery */}
        <Suspense fallback={<Skeleton className="aspect-square w-full" />}>
          <ProductGallery images={product.images} productTitle={product.title} />
        </Suspense>

        {/* Product Info */}
        <Suspense
          fallback={
            <div className="space-y-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-6 w-full" />
              ))}
            </div>
          }
        >
          <ProductInfo product={product} />
        </Suspense>
      </div>

      {/* Product Reviews */}
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <ProductReviews productId={product.id} reviews={{ average: 4.5, count: product.reviews.length }} />
      </Suspense>

      {/* Related Products */}
      <Suspense fallback={<Skeleton className="h-96 w-full mt-16" />}>
        <RelatedProducts currentProductId={product.id} categorySlug={primaryCategory.slug} />
      </Suspense>
    </div>
  )
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await getProduct(params.slug)

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: `${product.title} - ${product.brand} | Iconiqstore`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.images.map((img) => ({
        url: img.url,
        alt: img.alt,
      })),
    },
  }
}
