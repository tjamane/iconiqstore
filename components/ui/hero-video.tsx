"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Play, Pause } from "lucide-react"

interface HeroVideoProps {
  videoUrl: string
  posterUrl?: string
  title: string
  subtitle?: string
  ctaText?: string
  ctaLink?: string
  className?: string
}

export function HeroVideo({
  videoUrl,
  posterUrl,
  title,
  subtitle,
  ctaText = "Shop Now",
  ctaLink = "/new",
  className = "",
}: HeroVideoProps) {
  const [isPlaying, setIsPlaying] = useState(true)

  const togglePlay = async () => {
    const video = document.getElementById("hero-video") as HTMLVideoElement
    if (video) {
      if (isPlaying) {
        video.pause()
        setIsPlaying(false)
      } else {
        try {
          await video.play()
          setIsPlaying(true)
        } catch (error) {
          // Handle AbortError and other play interruptions silently
          console.log("[v0] Video play was interrupted:", error)
          // Don't update state if play failed
        }
      }
    }
  }

  return (
    <div className={`relative h-[70vh] md:h-[80vh] overflow-hidden ${className}`}>
      {/* Video Background */}
      <video
        id="hero-video"
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={posterUrl}
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="text-lg md:text-xl font-medium opacity-90">{subtitle}</p>}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-semibold px-8" asChild>
              <a href={ctaLink}>{ctaText}</a>
            </Button>
            <Button variant="ghost" size="lg" onClick={togglePlay} className="text-white hover:bg-white/20">
              {isPlaying ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
              {isPlaying ? "Pause" : "Play"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
