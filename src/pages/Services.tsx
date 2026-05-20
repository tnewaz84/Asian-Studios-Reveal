import { Film, Play, Music, Heart, Sparkles, Palette, Camera, Lightbulb, Video, CreditCard as Edit3, Volume2, Users } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      icon: <Film className="w-12 h-12" />,
      title: 'Post Production',
      tagline: 'Where Vision Meets Reality',
      description:
        'Transform raw footage into cinematic masterpieces with our comprehensive post-production services.',
      features: [
        { icon: <Edit3 className="w-5 h-5" />, text: 'Professional Video Editing' },
        { icon: <Palette className="w-5 h-5" />, text: 'Color Grading & Correction' },
        { icon: <Sparkles className="w-5 h-5" />, text: 'Visual Effects (VFX)' },
        { icon: <Volume2 className="w-5 h-5" />, text: 'Sound Design & Mixing' },
      ],
      showcase: 'From Hollywood-grade color grading to seamless transitions and effects, we ensure every frame tells your story perfectly.',
    },
    {
      icon: <Play className="w-12 h-12" />,
      title: 'Production',
      tagline: 'Bringing Ideas to Life',
      description:
        'Full-service production support with experienced crew, professional equipment, and creative direction.',
      features: [
        { icon: <Users className="w-5 h-5" />, text: 'Experienced On-Set Crew' },
        { icon: <Camera className="w-5 h-5" />, text: 'Professional Equipment' },
        { icon: <Lightbulb className="w-5 h-5" />, text: 'Creative Direction' },
        { icon: <Edit3 className="w-5 h-5" />, text: 'Scriptwriting Support' },
      ],
      showcase: 'Whether it\'s a single-camera interview or a multi-day shoot, our production team handles every detail with precision.',
    },
    {
      icon: <Music className="w-12 h-12" />,
      title: 'Music Videos',
      tagline: 'Visual Rhythm & Motion',
      description:
        'Create captivating music videos that amplify your sound and connect with your audience.',
      features: [
        { icon: <Video className="w-5 h-5" />, text: 'Concept Development' },
        { icon: <Camera className="w-5 h-5" />, text: 'Multi-Camera Coverage' },
        { icon: <Sparkles className="w-5 h-5" />, text: 'Creative Visual Effects' },
        { icon: <Palette className="w-5 h-5" />, text: 'Stylized Color Grading' },
      ],
      showcase: 'From independent artists to major labels, we create music videos that stand out and make an impact.',
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Pre-Wedding Films',
      tagline: 'Your Love Story Begins',
      description:
        'Cinematic pre-wedding films that capture your unique love story and build excitement for your big day.',
      features: [
        { icon: <Heart className="w-5 h-5" />, text: 'Love Story Narratives' },
        { icon: <Camera className="w-5 h-5" />, text: 'Scenic Location Shoots' },
        { icon: <Film className="w-5 h-5" />, text: 'Engagement Highlight Reels' },
        { icon: <Music className="w-5 h-5" />, text: 'Custom Soundtrack' },
      ],
      showcase: 'Tell the story of how you met, your journey together, and your dreams for the future in stunning cinematic quality.',
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Wedding Films',
      tagline: 'Forever Memories',
      description:
        'Full wedding day coverage capturing every precious moment with cinematic artistry and emotion.',
      features: [
        { icon: <Video className="w-5 h-5" />, text: 'Full-Day Coverage' },
        { icon: <Camera className="w-5 h-5" />, text: 'Multi-Angle Recording' },
        { icon: <Play className="w-5 h-5" />, text: 'Cinematic Highlights' },
        { icon: <Sparkles className="w-5 h-5" />, text: 'Drone Videography' },
      ],
      showcase: 'From getting ready to the final dance, we capture every tear, laugh, and celebration with unobtrusive elegance.',
    },
  ];

  return (
    <div className="bg-black text-white pt-20">
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-red-500">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Comprehensive video production services tailored to bring your vision to life with
              cinematic excellence and creative storytelling.
            </p>
          </div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:border-red-500/50 transition-all duration-300">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-20 h-20 bg-red-600/20 rounded-2xl flex items-center justify-center text-red-500 flex-shrink-0">
                        {service.icon}
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold mb-2">{service.title}</h2>
                        <p className="text-red-500 font-medium">{service.tagline}</p>
                      </div>
                    </div>

                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center space-x-3 bg-white/5 rounded-lg p-3"
                        >
                          <div className="text-red-500 flex-shrink-0">{feature.icon}</div>
                          <span className="text-sm">{feature.text}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-gray-500 italic leading-relaxed border-l-4 border-red-500 pl-4">
                      {service.showcase}
                    </p>
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <div className="aspect-video bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-3xl border border-white/10 flex items-center justify-center">
                    <div className="text-red-500/30">{service.icon}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-red-900 via-red-800 to-orange-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Let's discuss your vision and create something extraordinary together.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-10 py-5 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition transform hover:scale-105 text-lg"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
