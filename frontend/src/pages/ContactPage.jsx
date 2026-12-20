import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import { SCHOOL_INFO } from '../data/navigation.js';
import { api } from '../services/api.js';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setApiError('');
    try {
      await api.submitContact(form);
      setSuccess(true);
    } catch (err) {
      setApiError(err.message || 'Unable to send your message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        breadcrumb="Contact Us"
        eyebrow="Contact Us"
        title="Get in Touch with Our School Office"
        subtitle="We welcome enquiries about admissions, programmes, campus visits, and general information."
      />

      <section className="section">
        <div className="container editorial-grid-2">
          <div>
            <span className="section-eyebrow">School Details (Placeholder)</span>
            <h2>Visit or Reach Us</h2>
            <div className="accent-line" />

            <div className="editorial-panel editorial-panel--ivory" style={{ marginBottom: '1.5rem' }}>
              <ul className="clean-list">
                <li><MapPin size={18} /><span><strong>Address:</strong> {SCHOOL_INFO.address}</span></li>
                <li><Phone size={18} /><span><strong>Phone:</strong> {SCHOOL_INFO.phone}</span></li>
                <li><Mail size={18} /><span><strong>Email:</strong> {SCHOOL_INFO.email}</span></li>
                <li><Clock size={18} /><span><strong>Office Hours:</strong> Mon – Sat, 9:00 AM – 4:00 PM (Placeholder)</span></li>
                <li>
                  <MessageCircle size={18} />
                  <a href={SCHOOL_INFO.whatsappLink} target="_blank" rel="noreferrer" style={{ color: 'var(--color-royal)', fontWeight: 600 }}>
                    Chat on WhatsApp Enquiry
                  </a>
                </li>
              </ul>
            </div>

            <div
              className="editorial-panel"
              style={{ textAlign: 'center', padding: '3rem 1.5rem', backgroundColor: 'var(--color-bg-light)' }}
            >
              <MapPin size={28} style={{ color: 'var(--color-gold-dark)', marginBottom: '0.5rem' }} />
              <h3>Google Maps Integration Placeholder</h3>
              <p>Embed the verified Google Maps campus pin here once the official street address is confirmed.</p>
            </div>
          </div>

          <div className="editorial-panel">
            <h3 style={{ marginBottom: '1rem' }}>Send Us a Message</h3>

            {success ? (
              <div className="form-success-box">
                <CheckCircle2 size={26} style={{ marginBottom: '0.5rem' }} />
                <h3>Message Sent!</h3>
                <p>Thank you, <strong>{form.name}</strong>. Our school office has received your message and will respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {apiError && <div className="api-error-box">{apiError}</div>}

                <div className="form-field">
                  <label htmlFor="ctName">Full Name *</label>
                  <input id="ctName" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="ctEmail">Email *</label>
                    <input id="ctEmail" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="ctPhone">Phone</label>
                    <input id="ctPhone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="ctSubject">Subject *</label>
                  <input id="ctSubject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                </div>

                <div className="form-field">
                  <label htmlFor="ctMsg">Message *</label>
                  <textarea id="ctMsg" rows="4" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
