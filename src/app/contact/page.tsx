import BookingForm from '@/components/BookingForm';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Plan Your Trip</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Ready to start your adventure? Fill out the form below and our travel experts will craft the perfect itinerary for you.
          </p>
          <div className="h-1 w-20 bg-emerald-500 mx-auto mt-8 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-50 p-3 rounded-xl shrink-0">
                    <Phone className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Call Us</h4>
                    <p className="text-slate-600">+91 98765 43210</p>
                    <p className="text-sm text-slate-500 mt-1">Mon-Sat from 9am to 6pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-50 p-3 rounded-xl shrink-0">
                    <Mail className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Email Us</h4>
                    <p className="text-slate-600">hello@travelunbounded.com</p>
                    <p className="text-sm text-slate-500 mt-1">We\\'ll reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-50 p-3 rounded-xl shrink-0">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Headquarters</h4>
                    <p className="text-slate-600">541, 7th Main Rd, HAL 2nd Stage</p>
                    <p className="text-slate-600">Indiranagar, Bengaluru - 560008</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-900 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Dedicated Support</h3>
              <p className="text-emerald-100 leading-relaxed">
                Whether you\\'re still deciding on a destination or need help with a booked trip, our support team is always here for you.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Booking Enquiry</h2>
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
