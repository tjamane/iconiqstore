// Product types
export interface Product {
  id: string
  title: string
  slug: string
  description: string
  brand: string
  status: "ACTIVE" | "DRAFT" | "ARCHIVED"
  tags: string[]
  images: ProductImage[]
  variants: ProductVariant[]
  categories: Category[]
  collections: Collection[]
  reviews: Review[]
  createdAt: string
  updatedAt: string
}

export interface ProductImage {
  id: string
  productId: string
  url: string
  alt: string
  position: number
}

export interface ProductVariant {
  id: string
  productId: string
  sku: string
  title: string
  color: string
  size: string
  price: number
  compareAtPrice?: number
  stock: number
  position: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string
  position: number
  children?: Category[]
}

export interface Collection {
  id: string
  name: string
  slug: string
  description?: string
  position: number
}

export interface Review {
  id: string
  productId: string
  userId: string
  rating: number
  title?: string
  body?: string
  userName: string
  userImage?: string
  createdAt: string
}

// Cart types
export interface CartItem {
  id: string
  variantId: string
  quantity: number
  variant: ProductVariant & {
    product: Product
  }
}

export interface Cart {
  id: string
  items: CartItem[]
  total: number
  itemCount: number
}

// Filter and search types
export interface ProductFilters {
  categories?: string[]
  collections?: string[]
  colors?: string[]
  sizes?: string[]
  brands?: string[]
  priceRange?: {
    min: number
    max: number
  }
  inStock?: boolean
  onSale?: boolean
}

export interface ProductSort {
  field: "createdAt" | "price" | "title" | "popularity"
  direction: "asc" | "desc"
}

export interface PaginationParams {
  page?: number
  limit?: number
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Form types
export interface CheckoutFormData {
  email: string
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  province: string
  postalCode: string
  country: string
  phone?: string
  saveAddress?: boolean
  shippingMethod: string
  paymentMethod: string
}

export interface ReviewFormData {
  rating: number
  title?: string
  body?: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// Search types
export interface SearchResult {
  products: Product[]
  categories: Category[]
  collections: Collection[]
  total: number
}
