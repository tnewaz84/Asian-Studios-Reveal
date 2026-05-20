"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { label: "Home", value: "/" },
    { label: "About", value: "/about" },
    { label: "Services", value: "/services" },
    { label: "Locations", value: "/locations" },
    { label: "Contact", value: "/contact" },
  ]

  const isActive = (path: string) => pathname === path

  return (
    <nav className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center group">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/asian-studios-los-angeles-logo-Zsu7tZMnC74BnXjTdNzwzHQR5PTMG5.png"
              alt="Asian Studios Los Angeles"
              width={280}
              height={80}
              className="h-16 w-auto object-contain group-hover:opacity-80 transition"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.value}
                href={item.value}
                className={`text-sm font-medium transition ${
                  isActive(item.value) ? "text-red-500" : "text-white hover:text-red-400"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-6 py-2 bg-red-600 text-white text-sm font-semibold rounded-full hover:bg-red-700 transition"
            >
              Book Now
            </Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.value}
                href={item.value}
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  isActive(item.value) ? "bg-red-600 text-white" : "text-gray-300 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
