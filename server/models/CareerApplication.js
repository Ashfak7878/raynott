import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    qualification: { type: String, required: true, trim: true },
    experience: { type: String, required: true, trim: true },
    resumeFileName: { type: String, default: '' },
    coverMessage: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('CareerApplication', careerSchema);
