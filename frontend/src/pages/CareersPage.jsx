import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import { api } from '../services/api.js';

const OPENINGS = [
  { role: 'Primary School Educator (Placeholder)', dept: 'Teaching', type: 'Full-time' },
  { role: 'Middle & Secondary Subject Teacher (Placeholder)', dept: 'Teaching', type: 'Full-time' },
  { role: 'Admissions & Office Coordinator (Placeholder)', dept: 'Administration', type: 'Full-time' },
  { role: 'Librarian / Activity Coordinator (Placeholder)', dept: 'Support', type: 'Full-time' },
];

function CareersPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    qualification: '',
    experience: '',
    resumeFileName: '',
    coverMessage: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setApiError('');
    try {
      await api.submitCareerApplication(form);
      setSuccess(true);
    } catch (err) {
      setApiError(err.message || 'Unable to submit your application right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumb="Careers"
        eyebrow="Careers"
        title="Build Your Career with Raynott International School"
        subtitle="We welcome thoughtful educators and dedicated staff who share a passion for meaningful learning."
      />

      <section className="section">
        <div className="container editorial-grid-2">
          <div>
            <span className="section-eyebrow">Current Openings (Placeholder)</span>
            <h2>Teaching &amp; Administrative Opportunities</h2>
            <div className="accent-line" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {OPENINGS.map((job) => (
                <article key={job.role} className="editorial-panel editorial-panel--ivory">
                  <span className="placeholder-tag">{job.dept} · {job.type}</span>
                  <h3>{job.role}</h3>
                  <p>Official role specifications and eligibility details will be updated by school HR.</p>
                </article>
              ))}
            </div>
          </div>

          <div className="editorial-panel">
            <h3 style={{ marginBottom: '1rem' }}>Career Application Form</h3>

            {success ? (
              <div className="form-success-box">
                <CheckCircle2 size={26} style={{ marginBottom: '0.5rem' }} />
                <h3>Application Submitted</h3>
                <p>Thank you, <strong>{form.fullName}</strong>. Your application for <strong>{form.position}</strong> has been saved.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {apiError && <div className="api-error-box">{apiError}</div>}

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="cName">Full Name *</label>
                    <input id="cName" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cEmail">Email *</label>
                    <input id="cEmail" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="cPhone">Phone *</label>
                    <input id="cPhone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cPos">Position Applied For *</label>
                    <input id="cPos" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="e.g., Science Teacher" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="cQual">Qualification *</label>
                    <input id="cQual" required value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cExp">Experience *</label>
                    <input id="cExp" required value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="e.g., 3 years" />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="cResume">Upload Resume (PDF/DOC)</label>
                  <input
                    id="cResume"
                    type="file"
                    onChange={(e) =>
                      setForm({ ...form, resumeFileName: e.target.files?.[0]?.name || '' })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="cCover">Cover Message</label>
                  <textarea id="cCover" rows="3" value={form.coverMessage} onChange={(e) => setForm({ ...form, coverMessage: e.target.value })} />
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CareersPage;
