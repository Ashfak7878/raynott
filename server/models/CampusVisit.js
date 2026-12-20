import mongoose from 'mongoose';

const visitSchema = new mongoose.Schema(
  {
    parentName: { type: String, required: true, trim: true },
    studentName: { type: String, default: '', trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    classInterested: { type: String, default: '', trim: true },
    preferredDate: { type: String, required: true },
    preferredTime: { type: String, default: 'Morning (9:30 AM – 11:30 AM)', trim: true },
    notes: { type: String, default: '', trim: true },
    bookingId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export default mongoose.model('CampusVisit', visitSchema);
