import { MapPin, ArrowRight, Film, Heart, Music } from 'lucide-react';

interface LocationsProps {
  onNavigate: (page: string) => void;
}

export default function Locations({ onNavigate }: LocationsProps) {
  const locations = [
    {
      city: 'Glendale',
      page: 'location-glendale',
      description: 'Serving Glendale and surrounding communities with premium video production services.',
    },
    {
      city: 'Los Angeles',
      page: 'location-la',
      description: 'Based in the heart of LA, delivering world-class video production across the city.',
    },
    {
      city: 'Culver City',
      page: 'location-culver',
      description: 'Professional video production services in Culver City and the Westside.',
    },
    {
      city: 'West Los Angeles',
      page: 'location-westla',
      description: 'Expert cinematography and production for West LA clients and beyond.',
    },
    {
      city: 'Arcadia',
      page: 'location-arcadia',
      description: 'Bringing cinematic excellence to Arcadia and the San Gabriel Valley.',
    },
  ];

  return (
    <div className="bg-black text-white pt-20">
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/20 rounded-2xl mb-6">
              <MapPin className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Video Production <span className="text-red-500">Near You</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Looking for a video production house near you in Los Angeles? Asian Studios provides
              cinematic production services for music videos, weddings, and post-production right in
              your area.
            </p>
          </div>

          <div className="mb-24">
            <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-12 text-center">
              <h2 className="text-3xl font-bold mb-6">Serving Greater Los Angeles</h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
                With deep roots in Los Angeles and extensive experience across the region, we understand
                the unique character of each neighborhood. Our team travels throughout LA County to
                capture your story wherever it unfolds.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {locations.map((location, index) => (
              <button
                key={index}
                onClick={() => onNavigate(location.page)}
                className="group bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-red-500/50 hover:bg-white/10 transition-all duration-300 text-left"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-red-500" />
                    </div>
                    <h3 className="text-2xl font-bold group-hover:text-red-500 transition">
                      {location.city}
                    </h3>
                  </div>
                  <ArrowRight className="w-6 h-6 text-gray-500 group-hover:text-red-500 group-hover:translate-x-1 transition" />
                </div>
                <p className="text-gray-400 leading-relaxed">{location.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Services in <span className="text-red-500">Every Location</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              No matter where you are in Los Angeles County, we bring the same level of excellence to
              every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Weddings</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Full wedding coverage and pre-wedding films available throughout LA County.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Music className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Music Videos</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Creative music video production for artists across all LA neighborhoods.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-red-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Film className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Post Production</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Professional editing and post-production services for all types of content.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
