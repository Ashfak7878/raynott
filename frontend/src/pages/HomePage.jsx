import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  BookOpen,
  Building2,
  Compass,
  Trophy,
  ShieldCheck,
  Palette,
  Music,
  Theater,
  Award,
  Map,
  UserRound,
  CheckCircle2,
} from 'lucide-react';
import heroStudents from '../assets/hero-students.jpg';
import campusExterior from '../assets/campus-exterior.jpg';
import classroomLearning from '../assets/classroom-learning.jpg';
import schoolLibrary from '../assets/school-library.jpg';
import {
  HERO_PILLARS,
  WHY_CHOOSE_FEATURES,
  ACADEMIC_STAGES,
  BEYOND_CLASSROOM,
  NEWS_ITEMS,
  ACHIEVEMENT_PLACEHOLDERS,
  TESTIMONIALS_DEMO,
  CLASS_OPTIONS,
} from '../data/homeData.js';
import { api } from '../services/api.js';
import './HomePage.css';

const ICON_MAP = {
  Users,
  BookOpen,
  Building2,
  Compass,
  Trophy,
  ShieldCheck,
  Palette,
  Music,
  Theater,
  Award,
  Map,
};

function HomePage() {
  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    email: '',
    classInterested: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validateEnquiry() {
    const nextErrors = {};
    if (!formData.parentName.trim()) {
      nextErrors.parentName = 'Please enter parent or guardian name.';
    }
    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Please enter student name.';
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.classInterested) {
      nextErrors.classInterested = 'Please select a class stage.';
    }
    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateEnquiry();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitting(true);
    setApiError('');
    try {
      await api.submitEnquiry(formData);
      setSubmitted(true);
    } catch (err) {
      setApiError(err.message || 'Unable to submit your enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero" aria-label="Welcome to Raynott International School">
        <img
          src={heroStudents}
          alt="Students smiling in navy blazers on the Raynott International School campus"
          className="hero__media"
        />
        <div className="hero__overlay" aria-hidden="true" />

        <div className="container hero__content">
          <div className="hero__text">
            <span className="hero__eyebrow">
              Raynott International School
            </span>
            <h1 className="hero__title">
              Where Every Child&apos;s Potential
              <span className="hero__title-accent">Becomes a Possibility.</span>
            </h1>
            <p className="hero__subtitle">
              At Raynott International School, we believe education is more than
              academic achievement. It is about discovering abilities, developing
              character and preparing young minds to make a meaningful difference
              in the world.
            </p>
            <div className="hero__actions">
              <Link to="/about" className="btn btn-gold">
                Explore Our School
              </Link>
              <Link to="/admissions" className="btn hero__btn-white">
                Begin Your Admission Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OVERLAPPING 4-PILLAR STRIP (Reference Design Signature) */}
      <div className="pillars-band">
        <div className="container">
          <div className="pillars-strip">
            {HERO_PILLARS.map((pillar) => (
              <div key={pillar.number} className="pillar-item">
                <div className="pillar-num">{pillar.number}</div>
                <div>
                  <strong>{pillar.title}</strong>
                  <span>{pillar.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. WELCOME SECTION (Split Editorial) */}
      <section className="split-band" style={{ marginTop: '3rem' }}>
        <div className="split-band__media">
          <img
            src={campusExterior}
            alt="Modern campus architecture at Raynott International School"
          />
        </div>
        <div className="split-band__body">
          <span className="section-eyebrow">Welcome to Raynott</span>
          <h2>Welcome to a Place Where Learning Comes to Life</h2>
          <div className="accent-line" />
          <p>
            Raynott International School is committed to creating a supportive
            and engaging learning environment where students are encouraged to
            explore, question, discover and grow.
          </p>
          <p>
            Our approach focuses on academic development, creativity, confidence
            and character. We aim to provide students with meaningful learning
            experiences that help them become independent thinkers and
            responsible individuals.
          </p>
        </div>
      </section>

      {/* 3. ABOUT OUR SCHOOL (Reverse Split Editorial) */}
      <section className="split-band split-band--reverse split-band--white">
        <div className="split-band__media">
          <img
            src={classroomLearning}
            alt="Students collaborating with a teacher in a bright classroom"
          />
        </div>
        <div className="split-band__body">
          <span className="section-eyebrow">About Our School</span>
          <h2>Education That Goes Beyond the Classroom</h2>
          <div className="accent-line" />
          <p>
            We believe every student has unique abilities and potential. Our
            educational approach encourages curiosity, critical thinking,
            collaboration and continuous learning.
          </p>
          <p>
            Through a balanced combination of classroom education, practical
            experiences and extracurricular opportunities, we strive to support
            the overall development of every learner.
          </p>
          <div className="split-band__cta">
            <Link to="/about" className="btn btn-primary">
              Discover Our School
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE RAYNOTT */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Why Choose Raynott</span>
            <h2>A Balanced Foundation for Lifelong Learning</h2>
            <div className="accent-line" />
          </div>

          <div className="features-grid">
            {WHY_CHOOSE_FEATURES.map((feature) => {
              const Icon = ICON_MAP[feature.icon];
              return (
                <article key={feature.title} className="feature-item">
                  <Icon size={26} strokeWidth={1.6} className="feature-item__icon" />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ACADEMIC PROGRAMMES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Academic Programmes</span>
            <h2>Learning for Every Stage of Growth</h2>
            <div className="accent-line" />
            <p className="section-subtitle">
              From early curiosity to senior secondary readiness, each stage is
              designed to support steady confidence and academic depth.
            </p>
          </div>

          <div className="stages-list">
            {ACADEMIC_STAGES.map((item) => (
              <article key={item.title} className="stage-card">
                <span className="stage-card__label">{item.stage}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to={item.path} className="stage-card__link">
                  View Stage
                  <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. CHAIRMAN'S & PRINCIPAL'S MESSAGES */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Leadership Perspectives</span>
            <h2>Messages from School Leadership</h2>
            <div className="accent-line" />
          </div>

          <div className="messages-grid">
            <article className="message-card">
              <div className="message-card__header">
                <div className="portrait-placeholder" aria-hidden="true">
                  <UserRound size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="message-card__role">Chairman&apos;s Message</span>
                  <h3>A Message from Our Chairman</h3>
                </div>
              </div>
              <p>
                At Raynott International School, we believe that education plays
                a vital role in shaping individuals and building a better society.
              </p>
              <p>
                Our vision is to create an environment where students are
                encouraged to discover their strengths, develop confidence and
                approach the future with curiosity and responsibility.
              </p>
              <p>
                We remain committed to building a learning community that values
                knowledge, integrity and continuous growth.
              </p>
              <span className="message-card__note">
                Portrait &amp; official name placeholder — to be updated by school administration.
              </span>
            </article>

            <article className="message-card">
              <div className="message-card__header">
                <div className="portrait-placeholder" aria-hidden="true">
                  <UserRound size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="message-card__role">Principal&apos;s Message</span>
                  <h3>Learning, Growing and Achieving Together</h3>
                </div>
              </div>
              <p>
                Every child deserves an environment where they feel supported,
                valued and inspired to achieve their best.
              </p>
              <p>
                At Raynott International School, we aim to make learning
                meaningful through active participation, thoughtful guidance and
                opportunities to explore beyond textbooks.
              </p>
              <p>
                Our goal is to help students develop the knowledge, skills and
                confidence they need for the future.
              </p>
              <span className="message-card__note">
                Portrait &amp; official name placeholder — to be updated by school administration.
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* 8. CAMPUS & INFRASTRUCTURE */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Campus &amp; Infrastructure</span>
            <h2>Spaces Designed for Focused Discovery</h2>
            <div className="accent-line" />
          </div>

          <div className="campus-mosaic">
            <div className="mosaic-tile mosaic-tile--tall">
              <img src={campusExterior} alt="School campus building" />
              <div className="mosaic-tile__caption">
                <span>Environment</span>
                <strong>School Campus</strong>
              </div>
            </div>
            <div className="mosaic-tile">
              <img src={classroomLearning} alt="Modern classroom" />
              <div className="mosaic-tile__caption">
                <span>Academics</span>
                <strong>Smart Classrooms</strong>
              </div>
            </div>
            <div className="mosaic-tile">
              <img src={schoolLibrary} alt="School library" />
              <div className="mosaic-tile__caption">
                <span>Resources</span>
                <strong>Library</strong>
              </div>
            </div>
            <div className="mosaic-tile">
              <img src={classroomLearning} alt="Science and computer labs" />
              <div className="mosaic-tile__caption">
                <span>Practical Learning</span>
                <strong>Science &amp; Computer Labs</strong>
              </div>
            </div>
            <div className="mosaic-tile">
              <img src={heroStudents} alt="Sports and activity life" />
              <div className="mosaic-tile__caption">
                <span>Athletics &amp; Arts</span>
                <strong>Sports &amp; Activity Rooms</strong>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.75rem' }}>
            <Link to="/infrastructure" className="btn btn-outline">
              Explore Infrastructure
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. BEYOND CLASSROOM LEARNING */}
      <section className="section section-navy">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Beyond Classroom Learning</span>
            <h2>Discover. Participate. Excel.</h2>
            <div className="accent-line" />
          </div>

          <div className="activities-strip">
            {BEYOND_CLASSROOM.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div key={item.label} className="activity-chip">
                  <Icon size={24} strokeWidth={1.6} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. STUDENT LIFE */}
      <section className="split-band">
        <div className="split-band__media">
          <img
            src={schoolLibrary}
            alt="Students reading and studying together in the school library"
          />
        </div>
        <div className="split-band__body">
          <span className="section-eyebrow">Student Life</span>
          <h2>A Community Where Every Learner Belongs</h2>
          <div className="accent-line" />
          <p>
            Daily life at Raynott encourages collaboration, curiosity, and mutual
            respect. Whether studying in the library, contributing to group
            projects, or taking part in school clubs, students build friendships
            and confidence that last well beyond the classroom.
          </p>
          <div className="split-band__cta">
            <Link to="/student-life" className="btn btn-primary">
              Explore Student Life
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. LATEST NEWS & EVENTS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">News &amp; Updates</span>
            <h2>Latest News and Events</h2>
            <div className="accent-line" />
            <p className="section-subtitle">
              Sample demonstration entries shown below until verified school news
              and event dates are published.
            </p>
          </div>

          <div className="news-grid">
            {NEWS_ITEMS.map((item, index) => (
              <article key={item.title} className="news-card">
                <div className="news-card__img">
                  <img
                    src={
                      index === 0
                        ? campusExterior
                        : index === 1
                        ? classroomLearning
                        : schoolLibrary
                    }
                    alt={item.title}
                  />
                </div>
                <div className="news-card__body">
                  <span className="news-card__meta">
                    {item.category} · {item.date}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <Link to="/news" className="news-card__link">
                    Read More
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. STUDENT ACHIEVEMENTS */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Student Achievements</span>
            <h2>Celebrating Growth and Effort</h2>
            <div className="accent-line" />
            <p className="section-subtitle">
              No student names or awards are invented here. Verified
              accomplishments will be added once confirmed by the school.
            </p>
          </div>

          <div className="three-col-editorial">
            {ACHIEVEMENT_PLACEHOLDERS.map((item) => (
              <article key={item.title} className="achievement-box">
                <span className="achievement-box__label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. PARENT TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Parent Voices (Sample Content)</span>
            <h2>What Families Share About Our Community</h2>
            <div className="accent-line" />
          </div>

          <div className="three-col-editorial">
            {TESTIMONIALS_DEMO.map((item) => (
              <blockquote key={item.role} className="testimonial-card">
                <span className="testimonial-card__quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 14. ADMISSION ENQUIRY FORM */}
      <section className="section section-light" id="enquiry">
        <div className="container enquiry-layout">
          <div>
            <span className="section-eyebrow">Admission Enquiry</span>
            <h2>Give Your Child a Stronger Start</h2>
            <div className="accent-line" />
            <p className="section-subtitle">
              Share your details below and our admissions desk will be glad to
              guide you through the programme stages, campus visits, and
              application steps.
            </p>
          </div>

          <div className="enquiry-form">
            {submitted ? (
              <div className="form-success-box">
                <CheckCircle2 size={28} style={{ marginBottom: '0.5rem' }} />
                <h3>Enquiry Submitted Successfully!</h3>
                <p>
                  Thank you, <strong>{formData.parentName}</strong>. Our admissions
                  desk has received your enquiry for{' '}
                  <strong>{formData.studentName}</strong> ({formData.classInterested}).
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: '1rem' }}
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      parentName: '',
                      studentName: '',
                      phone: '',
                      email: '',
                      classInterested: '',
                      message: '',
                    });
                  }}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {apiError && <div className="api-error-box">{apiError}</div>}
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="parentName">Parent Name *</label>
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="Full name"
                    />
                    {errors.parentName && (
                      <span className="form-error">{errors.parentName}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="studentName">Student Name *</label>
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      value={formData.studentName}
                      onChange={handleChange}
                      placeholder="Child's full name"
                    />
                    {errors.studentName && (
                      <span className="form-error">{errors.studentName}</span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    {errors.phone && (
                      <span className="form-error">{errors.phone}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <span className="form-error">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="classInterested">Class Interested In *</label>
                  <select
                    id="classInterested"
                    name="classInterested"
                    value={formData.classInterested}
                    onChange={handleChange}
                  >
                    <option value="">Select a stage</option>
                    {CLASS_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.classInterested && (
                    <span className="form-error">{errors.classInterested}</span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Questions about admissions, curriculum, or campus visits..."
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 15. GALLERY PREVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Gallery</span>
            <h2>Moments Across Campus</h2>
            <div className="accent-line" />
          </div>

          <div className="gallery-preview-grid">
            <div className="gallery-preview-item">
              <img src={campusExterior} alt="Campus architecture" />
            </div>
            <div className="gallery-preview-item">
              <img src={classroomLearning} alt="Classroom collaboration" />
            </div>
            <div className="gallery-preview-item">
              <img src={schoolLibrary} alt="Library reading tables" />
            </div>
            <div className="gallery-preview-item">
              <img src={heroStudents} alt="Students on campus walkway" />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/gallery" className="btn btn-outline">
              View All Gallery
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FINAL CALL TO ACTION */}
      <section className="section section-navy">
        <div className="container final-cta">
          <span className="section-eyebrow">Admissions Open</span>
          <h2>Your Child&apos;s Journey Starts Here</h2>
          <div className="accent-line centered" />
          <p>
            Discover an environment where curiosity is encouraged, potential is
            nurtured and every learning experience matters.
          </p>
          <Link to="/admissions#apply" className="btn btn-gold">
            Apply for Admission
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
