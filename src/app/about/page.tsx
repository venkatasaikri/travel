import Image from 'next/image';
import { MapPin, Shield, Users, Compass, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  const offices = [
    {
      city: 'Bengaluru',
      type: 'Headquarters',
      address: '541, 7th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru – 560008, India'
    },
    {
      city: 'Kochi',
      type: 'Kerala Office',
      address: 'LR Towers, S Janatha Road, Palavivatton, Kochi – 682025, India'
    },
    {
      city: 'Nairobi',
      type: 'Kenya Office',
      address: 'Westpark Towers, Muthithi Road, Nairobi, P.O. Box 6950, Postal Code 00100, Kenya'
    }
  ];

  const values = [
    {
      title: 'Personally Vetted Experiences',
      description: "Every destination, resort, and activity we recommend has been personally experienced by our team. We don't just sell trips; we share our firsthand adventures.",
      icon: <Shield className="h-8 w-8 text-emerald-600" />
    },
    {
      title: 'Local Expert Guides',
      description: 'We partner with the best local guides who know the hidden gems and untold stories of their homeland, offering you an authentic immersion into the culture.',
      icon: <Users className="h-8 w-8 text-emerald-600" />
    },
    {
      title: 'Custom Itineraries',
      description: 'Your journey should be as unique as you are. We tailor every aspect of your trip to match your preferences, pace, and passions.',
      icon: <Compass className="h-8 w-8 text-emerald-600" />
    },
    {
      title: '24/7 Dedicated Support',
      description: 'From the moment you start planning until you return home safely, our dedicated support team is available round the clock to ensure a seamless experience.',
      icon: <HeartHandshake className="h-8 w-8 text-emerald-600" />
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
            alt="Travel group"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="text-xl text-slate-200">
            India's Most Trusted Experiential Travel Experts
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 -mt-32 relative z-20 border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Beyond the Catalogue</h2>
            <div className="prose prose-lg text-slate-600 mx-auto space-y-6 text-center">
              <p>
                Travel Unbounded was born from a simple belief — that the best journeys aren't sold from a catalogue. They're built around the people taking them.
              </p>
              <p>
                Headquartered in Bangalore with offices in Kerala and Nairobi, we design trips that blend comfort, culture, and raw nature. Every destination, resort, and activity we recommend has been personally experienced by our team.
              </p>
              <p className="text-xl font-medium text-emerald-700 italic pt-4">
                "From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay at sunset — we go where real stories are written, and we bring you along."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose Travel Unbounded</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                <div className="h-16 w-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Global Presence</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We operate across multiple time zones to bring you the best experiences and support.
            </p>
            <div className="h-1 w-20 bg-emerald-500 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-2xl">
                <div className="shrink-0">
                  <MapPin className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{office.city}</h3>
                  <p className="text-sm font-medium text-emerald-600 mb-3">{office.type}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{office.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
