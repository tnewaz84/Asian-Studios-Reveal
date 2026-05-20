import { Play, Film, Heart, Music, Sparkles, ArrowRight, MapPin } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    {
      icon: <Film className="w-8 h-8" />,
      title: 'Post Production',
      description: 'Editing, color grading, VFX, and sound design',
      page: 'services',
    },
    {
      icon: <Play className="w-8 h-8" />,
      title: 'Production',
      description: 'On-set crew, lighting, direction, scriptwriting',
      page: 'services',
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: 'Music Videos',
      description: 'For artists, labels, and independent creators',
      page: 'services',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Pre-Wedding Films',
      description: 'Love story films, engagement reels, cinematic shorts',
      page: 'services',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Wedding Films',
      description: 'Full coverage, cinematic highlights, drone videography',
      page: 'services',
    },
  ];

  const locations = [
    { name: 'Glendale', page: 'location-glendale' },
    { name: 'Los Angeles', page: 'location-la' },
    { name: 'Culver City', page: 'location-culver' },
    { name: 'West Los Angeles', page: 'location-westla' },
    { name: 'Arcadia', page: 'location-arcadia' },
  ];

  const companies = [
    { name: 'API Club', logo: '/companies/464977667_607155138491531_427352932830682079_n.png' },
    { name: 'Starlink Promotions', logo: '/companies/465120305_896465446035741_8596120462633080239_n.jpg' },
    { name: 'Company 3', logo: '/companies/465981393_579967758115519_3855403156676216307_n.jpg' },
    { name: 'After Office Talks', logo: '/companies/466045461_943846613925992_6600135928778705866_n.jpg' },
    { name: 'UJC', logo: '/companies/466943359_571848322266043_247022213579321661_n.jpg' },
    { name: 'Kumu USA', logo: '/companies/467463602_568920396100946_7771349069378460969_n.jpg' },
  ];

  return (
    <div className="bg-black text-white">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.1)_0%,transparent_65%)]"></div>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-64 h-64 bg-red-600 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-800 rounded-full filter blur-3xl animate-pulse delay-700"></div>
          </div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full">
            <span className="text-red-400 text-sm font-medium">Los Angeles Premier Video Production</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            Capturing Stories.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-orange-400">
              Creating Memories.
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Cinematic video production for weddings, music videos, and commercial projects across Los Angeles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>Book a Consultation Today</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="px-8 py-4 bg-white/10 backdrop-blur text-white font-semibold rounded-full hover:bg-white/20 transition border border-white/20"
            >
              View Our Work
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
            <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto animate-pulse"></div>
          </div>
        </div>
      </section>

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
              <button
                key={index}
                onClick={() => onNavigate(service.page)}
                className="group bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-red-500/50 hover:bg-white/10 transition-all duration-300 text-left"
              >
                <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-all text-red-400 group-hover:text-white">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-red-500 transition">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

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
                className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 flex items-center justify-center hover:bg-white/10 hover:border-red-500/30 transition-all group"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-full h-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity filter grayscale group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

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

          <div className="flex flex-wrap justify-center gap-4">
            {locations.map((location, index) => (
              <button
                key={index}
                onClick={() => onNavigate(location.page)}
                className="px-8 py-4 bg-white/5 backdrop-blur border border-white/10 rounded-full hover:border-red-500 hover:bg-white/10 transition-all text-lg font-medium group"
              >
                <span className="group-hover:text-red-500 transition">{location.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-red-900 via-red-800 to-orange-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Bring Your Story to Life
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Ready to create something extraordinary? Get in touch and let's discuss your vision.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-10 py-5 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition transform hover:scale-105 text-lg flex items-center justify-center space-x-2 mx-auto"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
}
