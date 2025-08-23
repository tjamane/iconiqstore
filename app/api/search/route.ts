import { type NextRequest, NextResponse } from "next/server"
import { searchProducts } from "@/lib/mock-data"

// Mock search function - in real app this would query the database
// async function searchProducts(query: string, limit = 10) {
//   // Simulate API delay
//   await new Promise((resolve) => setTimeout(resolve, 100))
//
//   // Mock search results
//   const mockResults = [
//     {
//       id: "1",
//       title: "Black Ribbed Bodysuit",
//       slug: "black-ribbed-bodysuit",
//       price: 299.99,
//       image: "/placeholder.svg?height=100&width=100",
//     },
//     {
//       id: "2",
//       title: "High-Waisted Jeans",
//       slug: "high-waisted-jeans",
//       price: 599.99,
//       image: "/placeholder.svg?height=100&width=100",
//     },
//     {
//       id: "3",
//       title: "Cropped Blazer",
//       slug: "cropped-blazer",
//       price: 899.99,
//       image: "/placeholder.svg?height=100&width=100",
//     },
//   ]
//     .filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))
//     .slice(0, limit)
//
//   return mockResults
// }

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const limit = Number.parseInt(searchParams.get("limit") || "10")

    if (!query || query.trim().length < 2) {
      return NextResponse.json({ products: [] })
    }

    const products = searchProducts(query.trim())
      .slice(0, limit)
      .map((product) => ({
        id: product.id,
        title: product.title,
        slug: product.slug,
        price: product.variants[0]?.price || 0,
        image: product.images[0]?.url,
      }))

    return NextResponse.json({
      products,
      query: query.trim(),
      total: products.length,
    })
  } catch (error) {
    console.error("Search API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
