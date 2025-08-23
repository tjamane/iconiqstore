import { HeroCarousel } from "@/components/ui/hero-carousel"
import { ProductCard } from "@/components/ui/product-card"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { mockProducts } from "@/lib/mock-data"

const collections = [
  {
    id: "new-in",
    name: "New In",
    slug: "new",
    image: "/images/women/cream-knit-dress.jpg",
    description: "Latest arrivals",
  },
  {
    id: "best-sellers",
    name: "Best Sellers",
    slug: "best-sellers",
    image: "/images/men/green-striped-sweater.jpg",
    description: "Customer favorites",
  },
  {
    id: "sale",
    name: "Sale",
    slug: "sale",
    image: "/images/women/pink-satin-camisole.jpg",
    description: "Up to 50% off",
  },
]

const heroSlides = [
  {
    type: "video" as const,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20design-qaC3ZkGXmFWibztcLekvc0LcegUIVz.mp4",
    poster: "/images/women/brown-crop-top-outfit.png",
    title: "NEW ARRIVALS",
    subtitle: "Discover the latest trends in fashion",
    ctaText: "Shop New Arrivals",
    ctaLink: "/new",
  },
  {
    type: "image" as const,
    src: "/images/men/cream-blazer-outfit.png",
    title: "MEN'S COLLECTION",
    subtitle: "Elevate your wardrobe with premium styles",
    ctaText: "Shop Men's",
    ctaLink: "/c/men",
  },
  {
    type: "image" as const,
    src: "/images/women/brown-crop-top-outfit.png",
    title: "WOMEN'S COLLECTION",
    subtitle: "Discover your unique style",
    ctaText: "Shop Women's",
    ctaLink: "/c/women",
  },
]

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Carousel Section */}
      <HeroCarousel slides={heroSlides} autoSlideInterval={4000} />

      {/* Featured Collections */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link key={collection.id} href={`/${collection.slug}`} className="group">
              <Card className="overflow-hidden border-0 shadow-none bg-transparent p-0">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center text-center text-white">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold mb-2">{collection.name}</h2>
                      <p className="text-lg opacity-90">{collection.description}</p>
                      {collection.id === "sale" && (
                        <Badge variant="destructive" className="mt-2">
                          Limited Time
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">New Arrivals</h2>
          <Button variant="outline" asChild>
            <Link href="/new">View All</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mockProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Best Sellers</h2>
            <Button variant="outline" asChild>
              <Link href="/best-sellers">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockProducts.slice(0, 4).map((product) => (
              <ProductCard key={`bestseller-${product.id}`} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Tiles */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Women's Section */}
          <Link href="/c/women" className="group">
            <Card className="overflow-hidden border-0 shadow-none bg-transparent p-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/women/brown-crop-top-outfit.png"
                  alt="Women's Collection"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Women's</h3>
                  <p className="text-lg opacity-90">Discover your style</p>
                </div>
              </div>
            </Card>
          </Link>

          {/* Men's Section */}
          <Link href="/c/men" className="group">
            <Card className="overflow-hidden border-0 shadow-none bg-transparent p-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/men/cream-blazer-outfit.png"
                  alt="Men's Collection"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Men's</h3>
                  <p className="text-lg opacity-90">Elevate your wardrobe</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* Sale Section */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="destructive" className="mb-4">
            Limited Time Offer
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Up to 50% Off</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">Don't miss out on our biggest sale of the season</p>
          <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-semibold px-8" asChild>
            <Link href="/sale">Shop Sale</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Free Shipping</h3>
            <p className="text-gray-600">Free shipping on orders over NAD 800</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Easy Returns</h3>
            <p className="text-gray-600">30-day return policy for all items</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Secure Payment</h3>
            <p className="text-gray-600">Your payment information is safe with us</p>
          </div>
        </div>
      </section>
    </div>
  )
}
