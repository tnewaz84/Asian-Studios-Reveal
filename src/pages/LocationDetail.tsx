import { MapPin, Film, Heart, Music, Play, Sparkles, Phone, Mail, ArrowRight } from 'lucide-react';

interface LocationDetailProps {
  city: string;
  onNavigate: (page: string) => void;
}

export default function LocationDetail({ city, onNavigate }: LocationDetailProps) {
  const locationData: Record<string, { name: string; intro: string; highlights: string[] }> = {
    'location-glendale': {
      name: 'Glendale',
      intro:
        'Asian Studios is proud to serve the vibrant community of Glendale with professional video production services. Our team knows the best filming locations throughout Glendale, from scenic parks to urban landscapes, ensuring your project captures the unique character of this beautiful city.',
      highlights: [
        'Brand Park and Library scenic backdrops',
        'Downtown Glendale urban settings',
        'Verdugo Mountains natural beauty',
        'Historic Alex Theatre area',
      ],
    },
    'location-la': {
      name: 'Los Angeles',
      intro:
        'Based in the entertainment capital of the world, Asian Studios brings Hollywood-quality production to your doorstep. With intimate knowledge of Los Angeles neighborhoods, iconic locations, and filming regulations, we make your vision a reality in the city of dreams.',
      highlights: [
        'Iconic LA landmarks and skyline',
        'Diverse neighborhoods and cultures',
        'Beach and mountain locations',
        'Urban and natural settings',
      ],
    },
    'location-culver': {
      name: 'Culver City',
      intro:
        'Culver City\'s rich film history meets modern production excellence through Asian Studios. We provide comprehensive video production services in the "Heart of Screenland," leveraging the area\'s cinematic heritage and contemporary creative energy for outstanding results.',
      highlights: [
        'Historic Culver Studios proximity',
        'Baldwin Hills Scenic Overlook',
        'Culver City Arts District',
        'Modern architecture and design',
      ],
    },
    'location-westla': {
      name: 'West Los Angeles',
      intro:
        'Serving West LA\'s sophisticated communities with premium video production services. From Brentwood to Santa Monica, our team understands the elegance and style of the Westside, delivering cinematic content that matches the area\'s refined aesthetic.',
      highlights: [
        'UCLA campus and Westwood Village',
        'Brentwood elegant estates',
        'Santa Monica proximity',
        'Century City modern architecture',
      ],
    },
    'location-arcadia': {
      name: 'Arcadia',
      intro:
        'Asian Studios brings professional video production to Arcadia and the San Gabriel Valley. We specialize in capturing the area\'s natural beauty, from the Santa Anita Park to the foothills of the San Gabriel Mountains, creating stunning visual stories.',
      highlights: [
        'Los Angeles County Arboretum',
        'Santa Anita Park grandeur',
        'San Gabriel Mountains backdrop',
        'Arcadia\'s tree-lined streets',
      ],
    },
  };

  const location = locationData[city] || locationData['location-la'];

  const services = [
    { icon: <Film className="w-6 h-6" />, title: 'Post Production', description: 'Professional editing and color grading' },
    { icon: <Play className="w-6 h-6" />, title: 'Production', description: 'Full-service on-location shoots' },
    { icon: <Music className="w-6 h-6" />, title: 'Music Videos', description: 'Creative visual storytelling' },
    { icon: <Heart className="w-6 h-6" />, title: 'Pre-Wedding Films', description: 'Love story cinematography' },
    { icon: <Sparkles className="w-6 h-6" />, title: 'Wedding Films', description: 'Complete wedding day coverage' },
  ];

  return (
    <div className="bg-black text-white pt-20">
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <button
              onClick={() => onNavigate('locations')}
              className="text-gray-400 hover:text-red-500 transition flex items-center space-x-2"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span>Back to Locations</span>
            </button>
          </div>

          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/20 rounded-2xl mb-6">
              <MapPin className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Video Production in <span className="text-red-500">{location.name}</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">{location.intro}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
            <div className="aspect-video bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-2xl border border-white/10 flex items-center justify-center">
              <MapPin className="w-24 h-24 text-red-500/30" />
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6">Local Expertise</h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Our team has extensive experience filming throughout {location.name}. We know the best
                times to shoot, the most photogenic locations, and how to navigate local permits and
                regulations for a seamless production experience.
              </p>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold mb-4">Featured Filming Locations:</h3>
                {location.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-400">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-24">
            <h2 className="text-4xl font-bold mb-12 text-center">
              Services in <span className="text-red-500">{location.name}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-red-500/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-red-600/20 rounded-xl flex items-center justify-center mb-4 text-red-500">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-400 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Local Testimonials</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                "Asian Studios captured our wedding in {location.name} beautifully. Their knowledge of the
                area and attention to detail made our film absolutely stunning."
              </p>
              <p className="text-red-500 font-semibold mt-4">- Happy Client</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border border-red-500/30 rounded-3xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Film in {location.name}?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Contact us today to discuss your project and schedule a consultation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="tel:3235550123"
                className="px-8 py-4 bg-white/10 backdrop-blur text-white font-semibold rounded-full hover:bg-white/20 transition border border-white/20 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>(323) 555-0123</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
