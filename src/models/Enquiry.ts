import mongoose, { Schema, Document } from 'mongoose';

export interface IEnquiry extends Document {
  fullName: string;
  contactNumber: string;
  email: string;
  dateOfTravel: Date;
  numberOfPeople: number;
  hotelCategory: 'Standard' | 'Deluxe' | 'Luxury';
  numberOfChildren: number;
  createdAt: Date;
}

const EnquirySchema: Schema = new Schema({
  fullName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String, required: true },
  dateOfTravel: { type: Date, required: true },
  numberOfPeople: { type: Number, required: true, min: 1 },
  hotelCategory: { 
    type: String, 
    required: true,
    enum: ['Standard', 'Deluxe', 'Luxury']
  },
  numberOfChildren: { type: Number, default: 0, min: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
