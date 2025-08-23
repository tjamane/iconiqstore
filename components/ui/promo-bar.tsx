"use client"

import { X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface PromoBarProps {
  message: string
  dismissible?: boolean
  className?: string
}

export function PromoBar({ message, dismissible = true, className = "" }: PromoBarProps) {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className={`bg-black text-white text-center py-2 px-4 text-sm font-medium ${className}`}>
      <div className="flex items-center justify-center gap-2">
        <span>{message}</span>
        {dismissible && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="h-auto p-1 text-white hover:bg-white/20"
          >
            <X className="h-3 w-3" />
            <span className="sr-only">Dismiss</span>
          </Button>
        )}
      </div>
    </div>
  )
}
