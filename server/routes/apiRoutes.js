import express from 'express';
import Enquiry from '../models/Enquiry.js';
import AdmissionApplication from '../models/AdmissionApplication.js';
import ContactMessage from '../models/ContactMessage.js';
import CareerApplication from '../models/CareerApplication.js';
import CampusVisit from '../models/CampusVisit.js';

const router = express.Router();

// Health check route
router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'Raynott International School API' });
});

// Homepage Admission Enquiry
router.post('/enquiries', async (req, res) => {
  try {
    const enquiry = await Enquiry.create(req.body);
    res.status(201).json({ message: 'Enquiry saved successfully.', id: enquiry._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/enquiries', async (_req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(50);
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Multi-step Online Admission Application
router.post('/admissions', async (req, res) => {
  try {
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const applicationId = `RIS-${randomCode}`;
    const saved = await AdmissionApplication.create({
      ...req.body,
      applicationId,
    });
    res.status(201).json({
      message: 'Admission application saved.',
      applicationId: saved.applicationId,
      status: saved.status,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Track Admission Status by Application ID
router.get('/admissions/:applicationId', async (req, res) => {
  try {
    const app = await AdmissionApplication.findOne({
      applicationId: req.params.applicationId.trim().toUpperCase(),
    }).select('applicationId studentFullName applyingClass status createdAt');

    if (!app) {
      return res.status(404).json({ message: 'No application found with that ID.' });
    }
    res.json(app);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Book a Campus Visit
router.post('/visits', async (req, res) => {
  try {
    const code = Math.floor(100000 + Math.random() * 900000);
    const bookingId = `VIS-${code}`;
    const visit = await CampusVisit.create({
      ...req.body,
      bookingId,
    });
    res.status(201).json({
      message: 'Campus visit booked successfully.',
      bookingId: visit.bookingId,
      preferredDate: visit.preferredDate,
      preferredTime: visit.preferredTime,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Contact Us Message
router.post('/contact', async (req, res) => {
  try {
    const msg = await ContactMessage.create(req.body);
    res.status(201).json({ message: 'Message saved.', id: msg._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Careers Application
router.post('/careers', async (req, res) => {
  try {
    const app = await CareerApplication.create(req.body);
    res.status(201).json({ message: 'Career application saved.', id: app._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
