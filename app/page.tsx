import { Play, Film, Heart, Music, Sparkles, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import HeroSlider from "@/components/hero-slider"
import CTASection from "@/components/cta-section"

export default function Home() {
  const services = [
    {
      icon: <Film className="w-8 h-8" />,
      title: "Post Production",
      description: "Editing, color grading, VFX, and sound design",
      href: "/services",
    },
    {
      icon: <Play className="w-8 h-8" />,
      title: "Production",
      description: "On-set crew, lighting, direction, scriptwriting",
      href: "/services",
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Music Videos",
      description: "For artists, labels, and independent creators",
      href: "/services",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Pre-Wedding Films",
      description: "Love story films, engagement reels, cinematic shorts",
      href: "/services",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Wedding Films",
      description: "Full coverage, cinematic highlights, drone videography",
      href: "/services",
    },
  ]

  const locations = [
    { name: "Glendale", href: "/locations/glendale" },
    { name: "Los Angeles", href: "/locations/los-angeles" },
    { name: "Culver City", href: "/locations/culver-city" },
    { name: "West Los Angeles", href: "/locations/west-los-angeles" },
    { name: "Arcadia", href: "/locations/arcadia" },
  ]

  const companies = [
    {
      name: "API Club",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/464977667_607155138491531_427352932830682079_n-r9j0XQWesiUZwBYp6rJ6rqFQbIGEA3.png",
    },
    {
      name: "Starlink Promotions",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/465981393_579967758115519_3855403156676216307_n-UwUSLVZLsiz5MEoevq4nfBUaCRGeoe.jpg",
    },
    {
      name: "Company 3",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/465120305_896465446035741_8596120462633080239_n-llITJXfiMsuWSrAtu44anBkUzm1No2.jpg",
    },
    {
      name: "After Office Talks",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/466943359_571848322266043_247022213579321661_n-92GDEwVdNRydnwA2cOmQTxlbOt9NC2.jpg",
    },
    {
      name: "UJC",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/466045461_943846613925992_6600135928778705866_n-CMqVOYalfliIOrcj3a6BfOmHGQxhM4.jpg",
    },
    {
      name: "Kumu USA",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/467463602_568920396100946_7771349069378460969_n-arolSuzOtDNCyu27UmibrRRorBROGc.jpg",
    },
  ]

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <HeroSlider />

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-red-500">Services</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From concept to completion, we bring your vision to life with cinematic excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="group bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-red-500/50 hover:bg-white/10 transition-all duration-300 text-left"
              >
                <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-all text-red-400 group-hover:text-white">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-red-500 transition">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-red-500">Asian Studios</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Industry-leading expertise combined with a passion for storytelling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Film className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Creative Storytelling</h3>
              <p className="text-gray-400 leading-relaxed">
                Every frame is crafted to tell your unique story with emotional depth and cinematic beauty.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Cinematic Quality</h3>
              <p className="text-gray-400 leading-relaxed">
                State-of-the-art equipment and techniques ensure your project looks stunning on any screen.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-3">LA-Based Experts</h3>
              <p className="text-gray-400 leading-relaxed">
                Deep knowledge of Los Angeles locations and production landscape for seamless execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Companies <span className="text-red-500">We Work With</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Trusted by leading brands and organizations across Los Angeles.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {companies.map((company, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 flex items-center justify-center hover:bg-white/10 hover:border-red-500/30 transition-all group min-h-[200px]"
              >
                <Image
                  src={company.logo || "/placeholder.svg"}
                  alt={company.name}
                  width={300}
                  height={200}
                  className="w-full h-auto max-h-[150px] object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Serving <span className="text-red-500">Los Angeles</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Professional video production services across the greater Los Angeles area.
            </p>
          </div>

          <div className="mb-12 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d52805.10787094443!2d-118.47213563359212!3d34.18931881407988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m5!1s0x80c297e98991fffb%3A0x201b58629d794db6!2s6520%20Woodman%20Ave%2C%20Van%20Nuys%2C%20CA%2091401%2C%20United%20States!3m2!1d34.1892547!2d-118.4309361!4m0!5e0!3m2!1sen!2sbd!4v1759654356615!5m2!1sen!2sbd"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            ></iframe>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {locations.map((location, index) => (
              <Link
                key={index}
                href={location.href}
                className="px-8 py-4 bg-white/5 backdrop-blur border border-white/10 rounded-full hover:border-red-500 hover:bg-white/10 transition-all text-lg font-medium group"
              >
                <span className="group-hover:text-red-500 transition">{location.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}
