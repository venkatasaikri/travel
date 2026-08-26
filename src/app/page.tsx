import Image from 'next/image';
import Link from 'next/link';
import DestinationCard from '@/components/DestinationCard';
import { destinations } from '@/data/destinations';

export default function Home() {
  const indiaDestinations = destinations.filter(d => d.category === 'india');
  const internationalDestinations = destinations.filter(d => d.category === 'international');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
            alt="Beautiful landscape"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 drop-shadow-lg tracking-tight animate-in fade-in zoom-in duration-700">
            India's Most Trusted <br className="hidden md:block"/> Experiential Travel Experts
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium drop-shadow-md animate-in fade-in zoom-in duration-700 delay-150">
            We design trips that blend comfort, culture, and raw nature. Real stories are written here, and we bring you along.
          </p>
          <div className="animate-in fade-in zoom-in duration-700 delay-300">
            <Link 
              href="/contact"
              className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(5,150,105,0.4)] hover:shadow-[0_0_30px_rgba(5,150,105,0.6)] transform hover:-translate-y-1"
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      </section>

      {/* India Destinations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Discover India</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              From the serene backwaters of Kerala to the majestic peaks of the Himalayas, explore the diverse beauty of India with our handcrafted itineraries.
            </p>
            <div className="h-1 w-20 bg-emerald-500 mx-auto mt-6 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {indiaDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* International Destinations Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">International Escapes</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Embark on unforgettable journeys across the globe. Experience unique cultures, wildlife, and landscapes tailored just for you.
            </p>
            <div className="h-1 w-20 bg-emerald-500 mx-auto mt-6 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internationalDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action Section */}
      <section className="py-24 bg-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
           <Image
            src="https://images.unsplash.com/photo-1504609813442-a8924e83f76e?q=80&w=2070&auto=format&fit=crop"
            alt="Travel texture"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to write your next real story?</h2>
          <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
            Our experiential travel experts are ready to curate a personalized journey that perfectly matches your preferences.
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-white text-emerald-900 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-emerald-50 transform hover:-translate-y-1"
          >
            Start Planning Now
          </Link>
        </div>
      </section>
    </div>
  );
}
