import { Phone, MapPin, Instagram, Youtube, Facebook, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/asian-studios-los-angeles-logo-Zsu7tZMnC74BnXjTdNzwzHQR5PTMG5.png"
                alt="Asian Studios"
                width={320}
                height={80}
                className="h-20 w-auto"
              />
            </div>
            <p className="text-sm text-gray-400 mb-6 max-w-md">
              Premier video production house in Los Angeles specializing in weddings, pre-weddings, music videos,
              production, and post-production services.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-red-500 transition">
                  Post Production
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-red-500 transition">
                  Production
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-red-500 transition">
                  Music Videos
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-red-500 transition">
                  Pre-Wedding Films
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-red-500 transition">
                  Wedding Films
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Locations</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/locations/glendale" className="hover:text-red-500 transition">
                  Glendale
                </Link>
              </li>
              <li>
                <Link href="/locations/los-angeles" className="hover:text-red-500 transition">
                  Los Angeles
                </Link>
              </li>
              <li>
                <Link href="/locations/culver-city" className="hover:text-red-500 transition">
                  Culver City
                </Link>
              </li>
              <li>
                <Link href="/locations/west-los-angeles" className="hover:text-red-500 transition">
                  West Los Angeles
                </Link>
              </li>
              <li>
                <Link href="/locations/arcadia" className="hover:text-red-500 transition">
                  Arcadia
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-white mb-1">Address</div>
                <div className="text-gray-400">6520 Woodman Ave, Van Nuys, CA 91401</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-white mb-1">Phone</div>
                <a href="tel:+18185701604" className="text-gray-400 hover:text-red-500 transition">
                  +1 818-570-1604
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-white mb-1">Hours</div>
                <div className="text-gray-400">Open 24 hours</div>
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Asian Studios. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
