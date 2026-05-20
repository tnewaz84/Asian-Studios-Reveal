import { Video, Mail, Phone, MapPin, Instagram, Youtube, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-black text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Video className="w-8 h-8 text-red-500" />
              <div>
                <div className="text-xl font-bold text-white">Asian Studios</div>
                <div className="text-xs text-gray-400">Video Production House</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6 max-w-md">
              Premier video production house in Los Angeles specializing in weddings, pre-weddings,
              music videos, production, and post-production services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-red-500 transition">
                  Post Production
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-red-500 transition">
                  Production
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-red-500 transition">
                  Music Videos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-red-500 transition">
                  Pre-Wedding Films
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-red-500 transition">
                  Wedding Films
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Locations</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('location-glendale')} className="hover:text-red-500 transition">
                  Glendale
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('location-la')} className="hover:text-red-500 transition">
                  Los Angeles
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('location-culver')} className="hover:text-red-500 transition">
                  Culver City
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('location-westla')} className="hover:text-red-500 transition">
                  West Los Angeles
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('location-arcadia')} className="hover:text-red-500 transition">
                  Arcadia
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-white mb-1">Main Office</div>
                <div className="text-gray-400">Los Angeles, California</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-white mb-1">Call Us</div>
                <div className="text-gray-400">(323) 555-0123</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-white mb-1">Email</div>
                <div className="text-gray-400">hello@asianstudios.com</div>
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Asian Studios. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
