import Image from 'next/image';
import Link from 'next/link';
import { Destination } from '@/data/destinations';
import { MapPin, ArrowRight } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 flex items-center gap-1 shadow-sm">
          <MapPin className="h-3 w-3" />
          {destination.country}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {destination.name}
        </h3>
        <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
          {destination.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">Starting from</p>
            <p className="text-lg font-bold text-slate-900">{destination.price}</p>
          </div>
          <Link 
            href="/contact" 
            className="flex items-center justify-center bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white h-10 w-10 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label={`Enquire about ${destination.name}`}
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
