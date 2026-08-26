"use client";

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

const enquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  contactNumber: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Invalid email address"),
  dateOfTravel: z.string().refine((date) => new Date(date) > new Date(), {
    message: "Travel date must be in the future",
  }),
  numberOfPeople: z.number().min(1, "At least 1 person is required"),
  hotelCategory: z.enum(['Standard', 'Deluxe', 'Luxury']),
  numberOfChildren: z.number().min(0).optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      numberOfPeople: 1,
      numberOfChildren: 0,
      hotelCategory: 'Deluxe'
    }
  });

  const selectedHotelCategory = watch('hotelCategory');

  const onSubmit = async (data: EnquiryFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong');
      }

      setSubmitStatus('success');
      reset();
    } catch (error: any) {
      setSubmitStatus('error');
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-6">
          <CheckCircle className="h-10 w-10 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank you!</h3>
        <p className="text-slate-600">
          Our travel expert will contact you within 24 hours to plan your perfect journey.
        </p>
        <button
          onClick={() => setSubmitStatus('idle')}
          className="mt-8 px-6 py-2 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors"
        >
          Book Another Trip
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitStatus === 'error' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3 text-red-700">
          <XCircle className="h-5 w-5 shrink-0" />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register('fullName')}
            className={`w-full px-4 py-3 rounded-lg border bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${
              errors.fullName ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-emerald-500'
            }`}
            placeholder="John Doe"
          />
          {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>}
        </div>

        {/* Contact Number */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Contact Number <span className="text-red-500">*</span>
          </label>
          <Controller
            name="contactNumber"
            control={control}
            render={({ field }) => (
              <PhoneInput
                {...field}
                international
                defaultCountry="IN"
                className={`w-full px-4 py-3 rounded-lg border bg-white outline-none transition-all PhoneInputWrapper ${
                  errors.contactNumber ? 'border-red-500' : 'border-slate-200 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500'
                }`}
              />
            )}
          />
          {errors.contactNumber && <p className="mt-1 text-sm text-red-500">{errors.contactNumber.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            {...register('email')}
            type="email"
            className={`w-full px-4 py-3 rounded-lg border bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${
              errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-emerald-500'
            }`}
            placeholder="john@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>

        {/* Date of Travel */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Date of Travel <span className="text-red-500">*</span>
          </label>
          <input
            {...register('dateOfTravel')}
            type="date"
            min={new Date().toISOString().split('T')[0]}
            className={`w-full px-4 py-3 rounded-lg border bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${
              errors.dateOfTravel ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-emerald-500'
            }`}
          />
          {errors.dateOfTravel && <p className="mt-1 text-sm text-red-500">{errors.dateOfTravel.message}</p>}
        </div>

        {/* Number of People */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Number of Adults <span className="text-red-500">*</span>
          </label>
          <input
            {...register('numberOfPeople', { valueAsNumber: true })}
            type="number"
            min="1"
            className={`w-full px-4 py-3 rounded-lg border bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${
              errors.numberOfPeople ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-emerald-500'
            }`}
          />
          {errors.numberOfPeople && <p className="mt-1 text-sm text-red-500">{errors.numberOfPeople.message}</p>}
        </div>

        {/* Number of Children */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Number of Children (Optional)
          </label>
          <input
            {...register('numberOfChildren', { valueAsNumber: true })}
            type="number"
            min="0"
            className={`w-full px-4 py-3 rounded-lg border bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${
              errors.numberOfChildren ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-emerald-500'
            }`}
          />
          {errors.numberOfChildren && <p className="mt-1 text-sm text-red-500">{errors.numberOfChildren.message}</p>}
        </div>

        {/* Hotel Category */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Hotel Category <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-4">
            {['Standard', 'Deluxe', 'Luxury'].map((category) => (
              <label
                key={category}
                className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedHotelCategory === category 
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                    : 'border-slate-200 hover:border-emerald-200 text-slate-600'
                }`}
              >
                <input
                  {...register('hotelCategory')}
                  type="radio"
                  value={category}
                  className="hidden"
                />
                <span className="font-medium">{category}</span>
              </label>
            ))}
          </div>
          {errors.hotelCategory && <p className="mt-1 text-sm text-red-500">{errors.hotelCategory.message}</p>}
        </div>
      </div>

      <div className="pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all focus:ring-4 focus:ring-emerald-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin h-6 w-6 mr-3" />
              Submitting...
            </>
          ) : (
            'Confirm Booking Enquiry'
          )}
        </button>
      </div>
    </form>
  );
}
