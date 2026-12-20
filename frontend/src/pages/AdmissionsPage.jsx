import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  ArrowRight,
  ArrowLeft,
  Search,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import { api } from '../services/api.js';

const STEPS = [
  'Student Info',
  'Parent / Guardian',
  'Address',
  'Documents',
  'Review & Submit',
];

const PROCEDURE = [
  'Submit the online admission enquiry or schedule a campus visit.',
  'Complete the multi-step online admission form with required details.',
  'Upload supporting documents for initial verification.',
  'Attend an informal family interaction / counselling session as scheduled.',
  'Receive confirmation and complete fee formalities upon approval.',
];

const AGE_CRITERIA = [
  { stage: 'Pre-Primary (Nursery)', age: '3+ Years (Placeholder)', notes: 'Subject to official school cutoff date' },
  { stage: 'Lower / Upper KG', age: '4+ to 5+ Years (Placeholder)', notes: 'Subject to official school cutoff date' },
  { stage: 'Primary (Grade 1)', age: '6+ Years (Placeholder)', notes: 'Birth certificate required' },
  { stage: 'Middle & Secondary', age: 'As per previous grade', notes: 'Transfer certificate & records required' },
];

const FEE_PLACEHOLDER = [
  { stage: 'Pre-Primary Education', tuition: 'To be confirmed by school', cycle: 'Term / Annual' },
  { stage: 'Primary Education', tuition: 'To be confirmed by school', cycle: 'Term / Annual' },
  { stage: 'Middle School', tuition: 'To be confirmed by school', cycle: 'Term / Annual' },
  { stage: 'Secondary Education', tuition: 'To be confirmed by school', cycle: 'Term / Annual' },
  { stage: 'Senior Secondary Education', tuition: 'To be confirmed by school', cycle: 'Term / Annual' },
];

const FAQS = [
  {
    q: 'Are admissions currently open?',
    a: 'Yes, admissions enquiries and campus visit appointments are open for the upcoming academic session. Availability varies by grade, so we encourage families to reach out early or contact our admissions desk at 8087659654.',
  },
  {
    q: 'How can I track my child’s admission application?',
    a: 'After submitting the online admission form, you will receive a unique Application Reference ID (for example, RIS-123456). Enter that ID in the Admission Status Tracking box above anytime to view the latest status of your application.',
  },
  {
    q: 'What documents are required during admission?',
    a: 'Please keep clear copies of the student’s Birth Certificate, Passport-size Photograph, Previous Academic Records, and Transfer Certificate (if applying from another school) ready in PDF, JPG, or PNG format (under 5 MB each).',
  },
  {
    q: 'Where can I view the official fee structure?',
    a: 'The fee schedule varies by stage from Pre-Primary to Senior Secondary. Families are welcome to request the latest detailed fee breakdown during their campus visit or by writing to raynottinfo@gmail.com.',
  },
  {
    q: 'Can we visit the campus before applying?',
    a: 'Of course! We warmly invite parents to tour the classrooms, library, laboratories, and activity spaces. Use the Book a Campus Visit form above to choose a preferred date and time slot.',
  },
  {
    q: 'What happens after we submit the online form?',
    a: 'Our admissions team reviews your application, verifies the submitted details, and contacts you to schedule a friendly parent-student interaction before confirming admission.',
  },
];

const INITIAL_FORM = {
  studentFullName: '',
  dob: '',
  gender: '',
  applyingClass: '',
  previousSchool: '',
  nationality: '',
  fatherName: '',
  motherName: '',
  guardianName: '',
  mobile: '',
  email: '',
  occupation: '',
  houseName: '',
  street: '',
  city: '',
  district: '',
  state: '',
  pinCode: '',
};

function AdmissionsPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [docs, setDocs] = useState({
    birthCertificate: null,
    transferCertificate: null,
    academicRecords: null,
    passportPhoto: null,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  // Status tracking state
  const [trackId, setTrackId] = useState('');
  const [trackResult, setTrackResult] = useState(null);
  const [trackError, setTrackError] = useState('');

  // Campus visit state
  const [visit, setVisit] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    email: '',
    classInterested: '',
    preferredDate: '',
    preferredTime: 'Morning (9:30 AM – 11:30 AM)',
    notes: '',
  });
  const [visitSubmitting, setVisitSubmitting] = useState(false);
  const [visitError, setVisitError] = useState('');
  const [visitConfirmation, setVisitConfirmation] = useState(null);

  // FAQ state
  const [openFaq, setOpenFaq] = useState(0);

  function updateField(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function handleFileChange(e) {
    const { name, files } = e.target;
    const file = files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, [name]: 'File must be under 5 MB.' }));
      return;
    }
    const allowed = ['application/pdf', 'image/jpeg', 'image/png'];
    if (!allowed.includes(file.type)) {
      setErrors((prev) => ({ ...prev, [name]: 'Only PDF, JPG, or PNG files are allowed.' }));
      return;
    }
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setDocs((prev) => ({ ...prev, [name]: file.name }));
  }

  function validateStep(currentStep) {
    const next = {};
    if (currentStep === 0) {
      if (!form.studentFullName.trim()) next.studentFullName = 'Student full name is required.';
      if (!form.dob) next.dob = 'Date of birth is required.';
      if (!form.gender) next.gender = 'Please select gender.';
      if (!form.applyingClass) next.applyingClass = 'Please select a class.';
      if (!form.nationality.trim()) next.nationality = 'Nationality is required.';
    } else if (currentStep === 1) {
      if (!form.fatherName.trim() && !form.motherName.trim() && !form.guardianName.trim()) {
        next.fatherName = 'Enter at least one parent or guardian name.';
      }
      if (!/^[0-9+\-\s]{8,15}$/.test(form.mobile.trim())) next.mobile = 'Valid mobile number required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid email required.';
    } else if (currentStep === 2) {
      if (!form.houseName.trim()) next.houseName = 'House name/number required.';
      if (!form.city.trim()) next.city = 'City is required.';
      if (!form.state.trim()) next.state = 'State is required.';
      if (!/^[0-9]{4,10}$/.test(form.pinCode.trim())) next.pinCode = 'Valid PIN code required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleNext() {
    if (validateStep(step)) setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  }

  async function handleAdmissionSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setApiError('');
    try {
      const response = await api.submitAdmission({ ...form, documents: docs });
      setSubmittedRef(response.applicationId || 'DEMO-SAVED');
    } catch (err) {
      setApiError(
        err.message || 'Unable to submit your application right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleTrack(e) {
    e.preventDefault();
    setTrackError('');
    setTrackResult(null);
    if (!trackId.trim()) return;
    try {
      const result = await api.trackAdmission(trackId.trim());
      setTrackResult(result);
    } catch (err) {
      setTrackError(err.message);
    }
  }

  async function handleVisitSubmit(e) {
    e.preventDefault();
    setVisitError('');
    setVisitConfirmation(null);

    if (!visit.parentName.trim()) {
      setVisitError('Please enter parent or guardian name.');
      return;
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(visit.phone.trim())) {
      setVisitError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visit.email.trim())) {
      setVisitError('Please enter a valid email address.');
      return;
    }
    if (!visit.preferredDate) {
      setVisitError('Please select a preferred visit date.');
      return;
    }

    setVisitSubmitting(true);
    try {
      const res = await api.bookCampusVisit(visit);
      setVisitConfirmation({
        bookingId: res.bookingId || 'CONFIRMED',
        parentName: visit.parentName,
        preferredDate: visit.preferredDate,
        preferredTime: visit.preferredTime,
      });
      setVisit({
        parentName: '',
        studentName: '',
        phone: '',
        email: '',
        classInterested: '',
        preferredDate: '',
        preferredTime: 'Morning (9:30 AM – 11:30 AM)',
        notes: '',
      });
    } catch (err) {
      setVisitError(err.message || 'Unable to book your visit right now. Please try again.');
    } finally {
      setVisitSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumb="Admissions"
        eyebrow="Admissions Open"
        title="Begin Your Child's Journey with Us!"
        subtitle="Choosing the right school is an important step in your child's future. At Raynott International School, we aim to make the admission process clear, convenient and welcoming for every family."
      />

      {/* Procedure & Documents */}
      <section className="section">
        <div className="container editorial-grid-2">
          <div className="editorial-panel editorial-panel--navy-top">
            <h3>Admission Procedure</h3>
            <ol className="clean-list" style={{ marginTop: '1rem' }}>
              {PROCEDURE.map((item, i) => (
                <li key={item}>
                  <strong style={{ color: 'var(--color-gold-dark)' }}>0{i + 1}.</strong>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="editorial-panel editorial-panel--gold-top">
            <h3>Required Documents</h3>
            <ul className="clean-list" style={{ marginTop: '1rem' }}>
              <li><FileText size={16} /><span>Birth Certificate</span></li>
              <li><FileText size={16} /><span>Previous School Transfer Certificate (if applicable)</span></li>
              <li><FileText size={16} /><span>Previous Academic Records / Report Card</span></li>
              <li><FileText size={16} /><span>Passport-size Photograph of the Student</span></li>
            </ul>
            <p style={{ marginTop: '1.15rem', fontSize: '0.84rem' }}>
              <strong>School Prospectus:</strong> Downloadable PDF prospectus
              will be linked here once released by the school office.
            </p>
          </div>
        </div>
      </section>

      {/* Age Criteria & Fee Structure */}
      <section className="section section-light" id="fees">
        <div className="container editorial-grid-2">
          <div>
            <span className="section-eyebrow">Eligibility &amp; Age Criteria</span>
            <h2>Class-wise Admission Guide</h2>
            <div className="accent-line" />
            <div className="table-wrap">
              <table className="info-table">
                <thead>
                  <tr>
                    <th>Stage</th>
                    <th>Age Guidance</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_CRITERIA.map((row) => (
                    <tr key={row.stage}>
                      <td><strong>{row.stage}</strong></td>
                      <td>{row.age}</td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <span className="section-eyebrow">Fee Structure</span>
            <h2>Transparent Fee Overview</h2>
            <div className="accent-line" />
            <div className="table-wrap">
              <table className="info-table">
                <thead>
                  <tr>
                    <th>Programme</th>
                    <th>Fee Amount</th>
                    <th>Cycle</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_PLACEHOLDER.map((row) => (
                    <tr key={row.stage}>
                      <td><strong>{row.stage}</strong></td>
                      <td>{row.tuition}</td>
                      <td>{row.cycle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Step Online Admission Form */}
      <section className="section" id="apply">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <span className="section-eyebrow">Online Admission Form</span>
            <h2>Apply Step by Step</h2>
            <div className="accent-line" />
          </div>

          <div className="editorial-panel">
            {submittedRef ? (
              <div className="form-success-box">
                <CheckCircle2 size={30} style={{ marginBottom: '0.5rem' }} />
                <h3>Application Submitted Successfully!</h3>
                <p>
                  Thank you! Your admission application for{' '}
                  <strong>{form.studentFullName}</strong> has been received. Your
                  reference ID is: <strong>{submittedRef}</strong>
                </p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.84rem' }}>
                  Note: Save this Application ID to check your status below.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: '1rem' }}
                  onClick={() => {
                    setSubmittedRef('');
                    setForm(INITIAL_FORM);
                    setDocs({
                      birthCertificate: null,
                      transferCertificate: null,
                      academicRecords: null,
                      passportPhoto: null,
                    });
                    setStep(0);
                  }}
                >
                  Start New Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleAdmissionSubmit} noValidate>
                <div className="step-progress">
                  {STEPS.map((label, idx) => (
                    <div
                      key={label}
                      className={`step-item ${idx === step ? 'step-item--active' : ''} ${
                        idx < step ? 'step-item--done' : ''
                      }`}
                    >
                      <div className="step-item__circle">{idx + 1}</div>
                      <strong>{label}</strong>
                    </div>
                  ))}
                </div>

                {apiError && <div className="api-error-box">{apiError}</div>}

                {/* Step 1 */}
                {step === 0 && (
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="studentFullName">Student Full Name *</label>
                      <input id="studentFullName" name="studentFullName" value={form.studentFullName} onChange={updateField} />
                      {errors.studentFullName && <span className="form-error">{errors.studentFullName}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="dob">Date of Birth *</label>
                      <input id="dob" name="dob" type="date" value={form.dob} onChange={updateField} />
                      {errors.dob && <span className="form-error">{errors.dob}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="gender">Gender *</label>
                      <select id="gender" name="gender" value={form.gender} onChange={updateField}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                      {errors.gender && <span className="form-error">{errors.gender}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="applyingClass">Applying for Class *</label>
                      <select id="applyingClass" name="applyingClass" value={form.applyingClass} onChange={updateField}>
                        <option value="">Select class</option>
                        <option value="Pre-Primary">Pre-Primary</option>
                        <option value="Primary (Grades 1-5)">Primary (Grades 1–5)</option>
                        <option value="Middle School (Grades 6-8)">Middle School (Grades 6–8)</option>
                        <option value="Secondary (Grades 9-10)">Secondary (Grades 9–10)</option>
                        <option value="Senior Secondary (Grades 11-12)">Senior Secondary (Grades 11–12)</option>
                      </select>
                      {errors.applyingClass && <span className="form-error">{errors.applyingClass}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="previousSchool">Previous School</label>
                      <input id="previousSchool" name="previousSchool" value={form.previousSchool} onChange={updateField} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="nationality">Nationality *</label>
                      <input id="nationality" name="nationality" value={form.nationality} onChange={updateField} />
                      {errors.nationality && <span className="form-error">{errors.nationality}</span>}
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {step === 1 && (
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="fatherName">Father&apos;s Name</label>
                      <input id="fatherName" name="fatherName" value={form.fatherName} onChange={updateField} />
                      {errors.fatherName && <span className="form-error">{errors.fatherName}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="motherName">Mother&apos;s Name</label>
                      <input id="motherName" name="motherName" value={form.motherName} onChange={updateField} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="guardianName">Guardian Name (if any)</label>
                      <input id="guardianName" name="guardianName" value={form.guardianName} onChange={updateField} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="mobile">Mobile Number *</label>
                      <input id="mobile" name="mobile" type="tel" value={form.mobile} onChange={updateField} />
                      {errors.mobile && <span className="form-error">{errors.mobile}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="email">Email Address *</label>
                      <input id="email" name="email" type="email" value={form.email} onChange={updateField} />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="occupation">Occupation</label>
                      <input id="occupation" name="occupation" value={form.occupation} onChange={updateField} />
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {step === 2 && (
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="houseName">House Name / Number *</label>
                      <input id="houseName" name="houseName" value={form.houseName} onChange={updateField} />
                      {errors.houseName && <span className="form-error">{errors.houseName}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="street">Street / Locality</label>
                      <input id="street" name="street" value={form.street} onChange={updateField} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="city">City *</label>
                      <input id="city" name="city" value={form.city} onChange={updateField} />
                      {errors.city && <span className="form-error">{errors.city}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="district">District</label>
                      <input id="district" name="district" value={form.district} onChange={updateField} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="state">State *</label>
                      <input id="state" name="state" value={form.state} onChange={updateField} />
                      {errors.state && <span className="form-error">{errors.state}</span>}
                    </div>
                    <div className="form-field">
                      <label htmlFor="pinCode">PIN Code *</label>
                      <input id="pinCode" name="pinCode" value={form.pinCode} onChange={updateField} />
                      {errors.pinCode && <span className="form-error">{errors.pinCode}</span>}
                    </div>
                  </div>
                )}

                {/* Step 4 */}
                {step === 3 && (
                  <div className="form-row">
                    {[
                      { name: 'birthCertificate', label: 'Birth Certificate (PDF/JPG/PNG)' },
                      { name: 'transferCertificate', label: 'Transfer Certificate (if applicable)' },
                      { name: 'academicRecords', label: 'Previous Academic Records' },
                      { name: 'passportPhoto', label: 'Passport-size Photograph' },
                    ].map((field) => (
                      <div key={field.name} className="form-field">
                        <label htmlFor={field.name}>{field.label}</label>
                        <input id={field.name} name={field.name} type="file" onChange={handleFileChange} />
                        {docs[field.name] && (
                          <span style={{ fontSize: '0.78rem', color: 'var(--color-success)' }}>
                            Selected: {docs[field.name]}
                          </span>
                        )}
                        {errors[field.name] && <span className="form-error">{errors[field.name]}</span>}
                      </div>
                    ))}
                  </div>
                )}

                {/* Step 5 */}
                {step === 4 && (
                  <div>
                    <h3 style={{ marginBottom: '1rem' }}>Review Your Application</h3>
                    <div className="editorial-grid-2" style={{ gap: '1rem', fontSize: '0.9rem' }}>
                      <div>
                        <p><strong>Student:</strong> {form.studentFullName}</p>
                        <p><strong>DOB:</strong> {form.dob} · {form.gender}</p>
                        <p><strong>Class:</strong> {form.applyingClass}</p>
                        <p><strong>Nationality:</strong> {form.nationality}</p>
                      </div>
                      <div>
                        <p><strong>Parent/Guardian:</strong> {form.fatherName || form.motherName || form.guardianName}</p>
                        <p><strong>Mobile:</strong> {form.mobile}</p>
                        <p><strong>Email:</strong> {form.email}</p>
                        <p><strong>Address:</strong> {form.houseName}, {form.city}, {form.state} — {form.pinCode}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-outline"
                    disabled={step === 0}
                    onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
                  >
                    <ArrowLeft size={16} />
                    Previous
                  </button>

                  {step < STEPS.length - 1 ? (
                    <button type="button" className="btn btn-primary" onClick={handleNext}>
                      Next Step
                      <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-gold" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Status Tracking & Campus Visit */}
      <section className="section section-light" id="visit">
        <div className="container editorial-grid-2">
          <div className="editorial-panel">
            <span className="section-eyebrow">Admission Status Tracking</span>
            <h3>Check Your Application</h3>
            <form onSubmit={handleTrack} style={{ marginTop: '1rem' }}>
              <div className="form-field">
                <label htmlFor="trackId">Application ID</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    id="trackId"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    placeholder="e.g., RIS-123456"
                  />
                  <button type="submit" className="btn btn-primary">
                    <Search size={16} />
                    Track
                  </button>
                </div>
              </div>
              {trackError && <p className="form-error">{trackError}</p>}
              {trackResult && (
                <div className="form-success-box" style={{ marginTop: '1rem' }}>
                  <p><strong>Student:</strong> {trackResult.studentFullName}</p>
                  <p><strong>Class:</strong> {trackResult.applyingClass}</p>
                  <p><strong>Status:</strong> {trackResult.status}</p>
                </div>
              )}
            </form>
          </div>

          <div className="editorial-panel">
            <span className="section-eyebrow">Book a Campus Visit</span>
            <h3>Schedule an Appointment</h3>
            {visitConfirmation ? (
              <div className="form-success-box" style={{ marginTop: '1rem' }}>
                <CheckCircle2 size={26} style={{ marginBottom: '0.5rem' }} />
                <h3>Campus Visit Requested!</h3>
                <p>
                  Thank you, <strong>{visitConfirmation.parentName}</strong>.
                  Your request for{' '}
                  <strong>{visitConfirmation.preferredDate}</strong> (
                  {visitConfirmation.preferredTime}) has been recorded.
                </p>
                <p style={{ marginTop: '0.4rem', fontSize: '0.86rem' }}>
                  Booking Reference: <strong>{visitConfirmation.bookingId}</strong>
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: '1rem' }}
                  onClick={() => setVisitConfirmation(null)}
                >
                  Book Another Visit
                </button>
              </div>
            ) : (
              <form onSubmit={handleVisitSubmit} style={{ marginTop: '1rem' }} noValidate>
                {visitError && <div className="api-error-box">{visitError}</div>}

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="vName">Parent / Guardian Name *</label>
                    <input
                      id="vName"
                      required
                      value={visit.parentName}
                      onChange={(e) => setVisit({ ...visit, parentName: e.target.value })}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="vStudent">Student Name</label>
                    <input
                      id="vStudent"
                      value={visit.studentName}
                      onChange={(e) => setVisit({ ...visit, studentName: e.target.value })}
                      placeholder="Child's name (optional)"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="vPhone">Phone Number *</label>
                    <input
                      id="vPhone"
                      type="tel"
                      required
                      value={visit.phone}
                      onChange={(e) => setVisit({ ...visit, phone: e.target.value })}
                      placeholder="e.g., 8087659654"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="vEmail">Email Address *</label>
                    <input
                      id="vEmail"
                      type="email"
                      required
                      value={visit.email}
                      onChange={(e) => setVisit({ ...visit, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="vClass">Class Interested In</label>
                    <select
                      id="vClass"
                      value={visit.classInterested}
                      onChange={(e) => setVisit({ ...visit, classInterested: e.target.value })}
                    >
                      <option value="">Select stage (optional)</option>
                      <option value="Pre-Primary">Pre-Primary</option>
                      <option value="Primary (Grades 1–5)">Primary (Grades 1–5)</option>
                      <option value="Middle School (Grades 6–8)">Middle School (Grades 6–8)</option>
                      <option value="Secondary (Grades 9–10)">Secondary (Grades 9–10)</option>
                      <option value="Senior Secondary (Grades 11–12)">Senior Secondary (Grades 11–12)</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="vDate">Preferred Date *</label>
                    <input
                      id="vDate"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={visit.preferredDate}
                      onChange={(e) => setVisit({ ...visit, preferredDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="vTime">Preferred Time Slot</label>
                  <select
                    id="vTime"
                    value={visit.preferredTime}
                    onChange={(e) => setVisit({ ...visit, preferredTime: e.target.value })}
                  >
                    <option value="Morning (9:30 AM – 11:30 AM)">Morning (9:30 AM – 11:30 AM)</option>
                    <option value="Midday (11:30 AM – 1:30 PM)">Midday (11:30 AM – 1:30 PM)</option>
                    <option value="Afternoon (2:00 PM – 3:30 PM)">Afternoon (2:00 PM – 3:30 PM)</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="vNotes">Questions or Notes</label>
                  <textarea
                    id="vNotes"
                    rows="2"
                    value={visit.notes}
                    onChange={(e) => setVisit({ ...visit, notes: e.target.value })}
                    placeholder="Anything you'd like to see or discuss during your visit..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-gold"
                  disabled={visitSubmitting}
                  style={{ width: '100%' }}
                >
                  {visitSubmitting ? 'Booking Visit...' : 'Book Campus Visit'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="section-header centered">
            <span className="section-eyebrow">Admission FAQs</span>
            <h2>Frequently Asked Questions</h2>
            <div className="accent-line" />
          </div>

          {FAQS.map((item, idx) => (
            <div key={item.q} className="faq-item">
              <button
                type="button"
                className="faq-trigger"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                aria-expanded={openFaq === idx}
              >
                <span>{item.q}</span>
                {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openFaq === idx && <div className="faq-body">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdmissionsPage;
