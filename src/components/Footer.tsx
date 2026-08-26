import Link from 'next/link';
import { Compass, Mail, Phone, MapPin, Globe, Camera, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group text-white">
              <Compass className="h-8 w-8 text-emerald-500" />
              <span className="font-bold text-2xl tracking-tight">
                Travel<span className="text-emerald-500">Unbounded</span>
              </span>
            </Link>
            <p className="text-slate-400 mt-4 leading-relaxed">
              India\\'s Most Trusted Experiential Travel Experts. We design trips that blend comfort, culture, and raw nature.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Camera className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Top Destinations</h3>
            <ul className="space-y-3">
              <li><span className="hover:text-emerald-400 cursor-pointer transition-colors">Kerala Backwaters</span></li>
              <li><span className="hover:text-emerald-400 cursor-pointer transition-colors">Masai Mara, Kenya</span></li>
              <li><span className="hover:text-emerald-400 cursor-pointer transition-colors">Ladakh Mountains</span></li>
              <li><span className="hover:text-emerald-400 cursor-pointer transition-colors">Ha Long Bay, Vietnam</span></li>
              <li><span className="hover:text-emerald-400 cursor-pointer transition-colors">Serengeti, Tanzania</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-1" />
                <span className="text-sm">541, 7th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru - 560008</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-sm">hello@travelunbounded.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Travel Unbounded. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
