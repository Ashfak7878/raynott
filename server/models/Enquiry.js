import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    parentName: { type: String, required: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    classInterested: { type: String, required: true, trim: true },
    message: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
