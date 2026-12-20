import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema(
  {
    applicationId: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ['Submitted', 'Under Review', 'Interview Scheduled', 'Approved', 'Waitlisted'],
      default: 'Submitted',
    },
    studentFullName: { type: String, required: true, trim: true },
    dob: { type: String, required: true },
    gender: { type: String, required: true, enum: ['Male', 'Female'] },
    applyingClass: { type: String, required: true },
    previousSchool: { type: String, default: '' },
    nationality: { type: String, required: true },

    fatherName: { type: String, default: '' },
    motherName: { type: String, default: '' },
    guardianName: { type: String, default: '' },
    mobile: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    occupation: { type: String, default: '' },

    houseName: { type: String, required: true },
    street: { type: String, default: '' },
    city: { type: String, required: true },
    district: { type: String, default: '' },
    state: { type: String, required: true },
    pinCode: { type: String, required: true },

    documents: {
      birthCertificate: { type: String, default: null },
      transferCertificate: { type: String, default: null },
      academicRecords: { type: String, default: null },
      passportPhoto: { type: String, default: null },
    },
  },
  { timestamps: true }
);

export default mongoose.model('AdmissionApplication', admissionSchema);
