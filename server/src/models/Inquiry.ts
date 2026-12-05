import mongoose, { Schema, type Document } from 'mongoose';

export interface IInquiry extends Document {
  name: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
  createdAt: Date;
}

const inquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    serviceInterest: {
      type: String,
      required: true,
      enum: [
        'Mechanical & Pipeline Works',
        'Civil & Infrastructure Works',
        'Building Construction',
        'Logistics & Heavy Machinery Rental',
        'General Inquiry',
      ],
    },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Inquiry =
  mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', inquirySchema);
