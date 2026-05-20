import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Abstract-Light-4K-Wallpaper-3840x2160-2cuWPaqPDLVFeCgJLzydhMDvGZDATG.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to Start Your Project?</h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Let's discuss your vision and create something extraordinary together. Get in touch with our team today.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center space-x-2 px-10 py-5 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition transform hover:scale-105 text-lg"
        >
          <span>Get in Touch</span>
          <ArrowRight className="w-6 h-6" />
        </Link>
      </div>
    </section>
  )
}
