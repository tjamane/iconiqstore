"use client"

import { useState } from "react"
import { Star, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  title: string
  body: string
  createdAt: Date
  verified: boolean
  helpful: number
  size?: string
  color?: string
}

interface ProductReviewsProps {
  productId: string
  reviews: {
    average: number
    count: number
  }
}

// Mock reviews data
const mockReviews: Review[] = [
  {
    id: "1",
    userId: "user1",
    userName: "Sarah M.",
    rating: 5,
    title: "Perfect fit and quality!",
    body: "This bodysuit is amazing! The fabric is so soft and stretchy, and it fits perfectly. I ordered my usual size and it's exactly what I expected. Will definitely buy more colors.",
    createdAt: new Date("2024-01-15"),
    verified: true,
    helpful: 12,
    size: "M",
    color: "Black",
  },
  {
    id: "2",
    userId: "user2",
    userName: "Jessica L.",
    rating: 4,
    title: "Great quality, runs small",
    body: "Love the quality and material, but it runs a bit small. I usually wear a medium but had to exchange for a large. Once I got the right size, it's perfect!",
    createdAt: new Date("2024-01-10"),
    verified: true,
    helpful: 8,
    size: "L",
    color: "White",
  },
  {
    id: "3",
    userId: "user3",
    userName: "Amanda K.",
    rating: 5,
    title: "Versatile and comfortable",
    body: "This bodysuit is so versatile! I can wear it with jeans, skirts, or under blazers. The material is comfortable and doesn't ride up. Highly recommend!",
    createdAt: new Date("2024-01-05"),
    verified: false,
    helpful: 15,
    size: "S",
    color: "Black",
  },
]

export function ProductReviews({ productId, reviews }: ProductReviewsProps) {
  const [sortBy, setSortBy] = useState("newest")
  const [showWriteReview, setShowWriteReview] = useState(false)

  const renderStars = (rating: number, size = "w-4 h-4") => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`${size} ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    mockReviews.forEach((review) => {
      distribution[review.rating as keyof typeof distribution]++
    })
    return distribution
  }

  const ratingDistribution = getRatingDistribution()

  return (
    <div className="space-y-8">
      <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

        {/* Reviews Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Overall Rating */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold">{reviews.average}</span>
              <div>
                <div className="flex items-center gap-1 mb-1">{renderStars(reviews.average)}</div>
                <p className="text-sm text-gray-600">Based on {reviews.count} reviews</p>
              </div>
            </div>

            <Button variant="outline" onClick={() => setShowWriteReview(!showWriteReview)} className="bg-transparent">
              Write a Review
            </Button>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2 text-sm">
                <span className="w-8">{rating}</span>
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{
                      width: `${(ratingDistribution[rating as keyof typeof ratingDistribution] / mockReviews.length) * 100}%`,
                    }}
                  />
                </div>
                <span className="w-8 text-right">{ratingDistribution[rating as keyof typeof ratingDistribution]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Write Review Form */}
        {showWriteReview && (
          <div className="border rounded-lg p-6 mb-8 bg-gray-50">
            <h3 className="font-semibold mb-4">Write a Review</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button key={i} className="p-1">
                      <Star className="w-6 h-6 text-gray-300 hover:text-yellow-400" />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Review Title</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="Summarize your review" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Review</label>
                <Textarea placeholder="Share your thoughts about this product" className="min-h-[100px]" />
              </div>
              <div className="flex gap-2">
                <Button>Submit Review</Button>
                <Button variant="outline" onClick={() => setShowWriteReview(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Sort Options */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold">Reviews ({mockReviews.length})</h3>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="highest">Highest Rated</SelectItem>
              <SelectItem value="lowest">Lowest Rated</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {mockReviews.map((review) => (
            <div key={review.id} className="border-b pb-6 last:border-b-0">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{review.userName}</span>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Verified Purchase
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">{renderStars(review.rating)}</div>
                    <span className="text-sm text-gray-600">{review.createdAt.toLocaleDateString()}</span>
                  </div>
                  {(review.size || review.color) && (
                    <div className="flex gap-2 text-xs text-gray-600">
                      {review.size && <span>Size: {review.size}</span>}
                      {review.color && <span>Color: {review.color}</span>}
                    </div>
                  )}
                  <h4 className="font-medium">{review.title}</h4>
                  <p className="text-gray-700">{review.body}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900">
                      <ThumbsUp className="w-3 h-3" />
                      Helpful ({review.helpful})
                    </button>
                    <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900">
                      <ThumbsDown className="w-3 h-3" />
                      Not Helpful
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Reviews */}
        <div className="text-center mt-8">
          <Button variant="outline">Load More Reviews</Button>
        </div>
      </div>
    </div>
  )
}
