import { Users, Target, Award } from "lucide-react"
import Image from "next/image"
import CTASection from "@/components/cta-section"

export default function About() {
  const team = [
    {
      name: "Creative Director",
      role: "Creative Director",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-u5cUBDN1rnlvEsHFCcjDvJE5CilcER.png",
      description: "Leading the creative vision and ensuring every project tells a compelling story.",
    },
    {
      name: "Lead Cinematographer",
      role: "Lead Cinematographer",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ua6pWplkCgmoMImRWDpx8AeLmsXgQq.png",
      description: "Capturing stunning visuals with expert lighting and camera work.",
    },
  ]

  return (
    <div className="bg-black text-white pt-20">
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-red-500">Asian Studios</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Established in the heart of Los Angeles, Asian Studios has been crafting cinematic stories that resonate
              with audiences worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="aspect-video rounded-2xl border border-white/10 overflow-hidden relative">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nVsCHR7JIVKe8Ulir0H8KLdUbYKd5d.png"
                alt="Asian Studios team member"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Founded by a collective of passionate filmmakers and visual artists, Asian Studios emerged from a
                  shared vision: to create video content that transcends traditional boundaries and captures the
                  authentic essence of every story.
                </p>
                <p>
                  Based in Los Angeles, the entertainment capital of the world, we've had the privilege of working with
                  diverse clients ranging from independent artists and couples celebrating their love stories to
                  established brands seeking cinematic excellence.
                </p>
                <p>
                  Our approach combines technical expertise with artistic sensitivity, ensuring that every frame serves
                  the story and every project receives the dedication it deserves.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-10">
              <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To deliver exceptional video production services that capture authentic moments and create lasting
                memories. We strive to push creative boundaries while maintaining the highest standards of
                professionalism and craftsmanship.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-10">
              <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To be the most trusted name in Los Angeles video production, known for our cinematic storytelling,
                innovative techniques, and unwavering commitment to bringing our clients' visions to life with artistry
                and precision.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/20 rounded-2xl mb-6">
              <Users className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet the Crew</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A talented collective of directors, cinematographers, editors, and sound designers dedicated to visual
              excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-red-500/50 hover:bg-white/10 transition-all duration-300"
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-red-900/30 to-orange-900/30 rounded-xl mb-6 overflow-hidden relative">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-red-500 transition">{member.role}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Behind the Scenes</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our team in action, capturing cinematic moments across Los Angeles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="aspect-video rounded-2xl border border-white/10 overflow-hidden relative group">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2022-08-26-8gcSeufmlkUVbqZ79nuWlfWTcKN1HD.webp"
                alt="Cinematographer with professional gimbal rig"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-video rounded-2xl border border-white/10 overflow-hidden relative group">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2022-08-26%20%284%29-PCXDXuoL9jdbnEElY9Eh7t1McKdPsy.webp"
                alt="Film crew on location"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border border-red-500/30 rounded-3xl p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Behind-the-Scenes Excellence</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our process combines meticulous planning, creative improvisation, and technical mastery. From location
              scouting to final color grading, we obsess over every detail to ensure your project exceeds expectations.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
