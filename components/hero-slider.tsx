"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Phone, Clock } from "lucide-react"

const slides = [
  {
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raphael%20Estrada%20-%20Asian%20Studios%20-%20Director%20-%20Los%20Angeles-XeRsnuTdj0y2u0HS1tYcZfn8XelFXj.jpg",
    alt: "Professional videographer with camera rig in studio",
  },
  {
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/465747553_3855850278022952_7238382574414784634_n-RXFz1UrQm7Dk6oQqQAifwSLU7FM7Kl.png",
    alt: "Asian Studios logo",
  },
  {
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raphael%20Estrada%20-%20Asian%20Studios%20-%20Director%20-%20california-NDvGdA6VptEoEjad3lh02nuSrlehdY.jpg",
    alt: "Director operating gimbal camera on film set",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3507950-b4kMOVSYylZJmcJKezrcHTZRDhPms2.webp",
    alt: "Video production concept with vintage camera",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2022-08-26-8gcSeufmlkUVbqZ79nuWlfWTcKN1HD.webp",
    alt: "Cinematographer with gimbal rig at sunset",
  },
  {
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2022-08-26%20%284%29-PCXDXuoL9jdbnEElY9Eh7t1McKdPsy.webp",
    alt: "Film crew on location during golden hour",
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slider Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block mb-6 px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full backdrop-blur-sm">
            <span className="text-red-400 text-sm font-medium">Los Angeles Premier Video Production</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight text-white">
            Capturing Stories.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-orange-400">
              Creating Memories.
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Cinematic video production for weddings, music videos, and commercial projects across Los Angeles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/contact"
              className="px-8 py-4 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>Book a Consultation Today</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-white/10 backdrop-blur text-white font-semibold rounded-full hover:bg-white/20 transition border border-white/20"
            >
              View Our Work
            </Link>
          </div>
        </div>

        {/* Contact Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition">
            <MapPin className="w-8 h-8 text-red-500 mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Address</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              6520 Woodman Ave,
              <br />
              Van Nuys, CA 91401
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition">
            <Phone className="w-8 h-8 text-red-500 mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Phone</h3>
            <a href="tel:+18185701604" className="text-gray-300 text-sm hover:text-red-400 transition">
              +1 818-570-1604
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition">
            <Clock className="w-8 h-8 text-red-500 mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Hours</h3>
            <p className="text-gray-300 text-sm">Open 24 hours</p>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white p-3 rounded-full transition"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white p-3 rounded-full transition"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-red-500 w-8" : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
