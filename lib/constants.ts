export const SITE_CONFIG = {
  name: "Iconiqstore",
  description: "Fashion Forward - Discover the latest trends",
  url: "http://localhost:3000",
  currency: "NAD",
  currencySymbol: "N$",
  freeShippingThreshold: 800,
  maxCartItems: 50,
  maxWishlistItems: 100,
}

export const ROUTES = {
  home: "/",
  shop: "/shop",
  newArrivals: "/new",
  sale: "/sale",
  search: "/search",
  cart: "/cart",
  checkout: "/checkout",
} as const

export const PRODUCT_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"] as const

export const PRODUCT_COLORS = [
  "Black",
  "White",
  "Gray",
  "Navy",
  "Brown",
  "Beige",
  "Red",
  "Pink",
  "Blue",
  "Green",
  "Yellow",
  "Orange",
  "Purple",
] as const

export const ORDER_STATUSES = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
} as const
