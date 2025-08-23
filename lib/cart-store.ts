"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface CartItem {
  id: string
  variantId: string
  productId: string
  productTitle: string
  variantTitle: string
  price: number
  compareAtPrice?: number
  quantity: number
  image?: string
  color: string
  size: string
  stock: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: Omit<CartItem, "id">) => void
  removeItem: (variantId: string) => void
  updateQuantity: (variantId: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  setIsOpen: (open: boolean) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (newItem) => {
        const items = get().items
        const existingItem = items.find((item) => item.variantId === newItem.variantId)

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.variantId === newItem.variantId
                ? { ...item, quantity: Math.min(item.quantity + newItem.quantity, item.stock) }
                : item,
            ),
          })
        } else {
          set({
            items: [
              ...items,
              {
                ...newItem,
                id: `${newItem.variantId}-${Date.now()}`,
                quantity: Math.min(newItem.quantity, newItem.stock),
              },
            ],
          })
        }
      },
      removeItem: (variantId) => {
        set({
          items: get().items.filter((item) => item.variantId !== variantId),
        })
      },
      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId)
          return
        }

        set({
          items: get().items.map((item) =>
            item.variantId === variantId ? { ...item, quantity: Math.min(quantity, item.stock) } : item,
          ),
        })
      },
      clearCart: () => {
        set({ items: [] })
      },
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
      setIsOpen: (open) => {
        set({ isOpen: open })
      },
    }),
    {
      name: "cart-storage",
    },
  ),
)
