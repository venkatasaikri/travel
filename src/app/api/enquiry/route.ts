import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Enquiry from '@/models/Enquiry';
import { z } from 'zod';

// Define the validation schema (same as client-side)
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

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate request body
    const validatedData = enquirySchema.parse(body);

    // Connect to the database
    await connectToDatabase();

    // Create and save the new enquiry
    const newEnquiry = new Enquiry({
      ...validatedData,
      dateOfTravel: new Date(validatedData.dateOfTravel)
    });
    
    await newEnquiry.save();

    return NextResponse.json(
      { message: "Enquiry submitted successfully", id: newEnquiry._id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Enquiry submission error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

// Optional GET route to fetch enquiries (for admin purposes)
export async function GET() {
  try {
    await connectToDatabase();
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    return NextResponse.json({ enquiries }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to fetch enquiries" },
      { status: 500 }
    );
  }
}
