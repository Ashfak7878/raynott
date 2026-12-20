import { Link } from 'react-router-dom';
import {
  Eye,
  Target,
  ShieldCheck,
  HeartHandshake,
  Scale,
  Lightbulb,
  Award,
  Users,
  Compass,
  UserRound,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import campusExterior from '../assets/campus-exterior.jpg';
import classroomLearning from '../assets/classroom-learning.jpg';

const CORE_VALUES = [
  { icon: ShieldCheck, name: 'Integrity', text: 'Encouraging honesty, fairness, and principled choices in every setting.' },
  { icon: HeartHandshake, name: 'Respect', text: 'Valuing every individual, perspective, culture, and contribution.' },
  { icon: Scale, name: 'Responsibility', text: 'Taking thoughtful ownership of learning, actions, and community.' },
  { icon: Lightbulb, name: 'Creativity', text: 'Welcoming imagination, curiosity, and fresh approaches to problems.' },
  { icon: Award, name: 'Excellence', text: 'Striving for steady personal growth and care in every endeavour.' },
  { icon: Users, name: 'Collaboration', text: 'Learning together through dialogue, teamwork, and mutual support.' },
  { icon: Compass, name: 'Leadership', text: 'Building quiet confidence to guide, serve, and contribute positively.' },
];

const WHY_US = [
  'Student-centred teaching that values understanding over memorisation.',
  'Balanced focus on academics, values, sports, and creative expression.',
  'Safe, structured, and welcoming campus environment.',
  'Ongoing communication between teachers, parents, and learners.',
  'Encouragement of independent thinking and practical exploration.',
  'Dedicated guidance for every stage from Pre-Primary to Senior Secondary.',
];

function AboutPage() {
  return (
    <div>
      <PageBanner
        breadcrumb="About Us"
        eyebrow="About Raynott International School"
        title="Purposeful Education, Built on Character and Trust"
        subtitle="Discover our vision, mission, core values, educational philosophy, and leadership perspectives."
      />

      {/* 1. Our History (Honest Placeholder) */}
      <section className="section">
        <div className="container editorial-grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow">Our History</span>
            <h2>A Commitment to Meaningful Learning</h2>
            <div className="accent-line" />
            <span className="placeholder-tag">Official History Placeholder</span>
            <p>
              Verified founding dates, milestones, and institutional history for
              Raynott International School will be published here once confirmed
              by school management. No historical facts or dates have been
              invented.
            </p>
            <p>
              At its heart, the school&apos;s purpose is clear: to nurture a calm,
              respectful, and intellectually engaging community where every
              student feels encouraged to grow with confidence.
            </p>
          </div>
          <div className="showcase-row__media">
            <img src={campusExterior} alt="Raynott International School campus" />
          </div>
        </div>
      </section>

      {/* 2 & 3. Vision & Mission */}
      <section className="section section-light">
        <div className="container editorial-grid-2">
          <article className="editorial-panel editorial-panel--navy-top">
            <Eye size={28} strokeWidth={1.6} className="panel-icon" />
            <h3>Our Vision</h3>
            <p>
              &ldquo;To create an inspiring educational environment where every
              student develops knowledge, confidence, leadership and a passion
              for lifelong learning.&rdquo;
            </p>
          </article>

          <article className="editorial-panel editorial-panel--gold-top">
            <Target size={28} strokeWidth={1.6} className="panel-icon" />
            <h3>Our Mission</h3>
            <p>
              &ldquo;To deliver meaningful education through academic excellence,
              innovation, character development, technology and extracurricular
              opportunities.&rdquo;
            </p>
          </article>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Our Core Values</span>
            <h2>Principles That Guide Every Day</h2>
            <div className="accent-line" />
          </div>

          <div className="editorial-grid-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article key={val.name} className="editorial-panel editorial-panel--ivory">
                  <Icon size={24} strokeWidth={1.6} className="panel-icon" />
                  <h3>{val.name}</h3>
                  <p>{val.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Educational Philosophy */}
      <section className="section section-light">
        <div className="container editorial-grid-2" style={{ alignItems: 'center' }}>
          <div className="showcase-row__media">
            <img src={classroomLearning} alt="Collaborative classroom discussion" />
          </div>
          <div>
            <span className="section-eyebrow">Educational Philosophy</span>
            <h2>Encouraging Curiosity, Understanding, and Growth</h2>
            <div className="accent-line" />
            <p>
              We believe meaningful learning begins when students feel safe to
              ask questions, explore ideas, and connect classroom concepts with
              everyday life.
            </p>
            <p>
              Our educational philosophy balances structured academic depth with
              creativity, reflection, collaboration, and respect for individual
              learning styles.
            </p>
          </div>
        </div>
      </section>

      {/* 6, 7 & 8. Leadership Messages */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Messages</span>
            <h2>Voices of School Leadership</h2>
            <div className="accent-line" />
          </div>

          <div className="editorial-grid-3">
            <article className="editorial-panel editorial-panel--gold-top">
              <div className="portrait-placeholder" style={{ marginBottom: '1rem' }}>
                <UserRound size={28} strokeWidth={1.5} />
              </div>
              <span className="placeholder-tag">Chairman&apos;s Message</span>
              <h3>Building a Stronger Community</h3>
              <p>
                At Raynott International School, education plays a vital role in
                shaping thoughtful individuals and building a better society. We
                remain committed to knowledge, integrity, and continuous growth.
              </p>
            </article>

            <article className="editorial-panel editorial-panel--navy-top">
              <div className="portrait-placeholder" style={{ marginBottom: '1rem' }}>
                <UserRound size={28} strokeWidth={1.5} />
              </div>
              <span className="placeholder-tag">Director&apos;s Message</span>
              <h3>Guiding With Vision &amp; Care</h3>
              <p>
                Placeholder message for the Director. Official remarks and
                verified biography will be updated here once supplied by school
                leadership.
              </p>
            </article>

            <article className="editorial-panel editorial-panel--gold-top">
              <div className="portrait-placeholder" style={{ marginBottom: '1rem' }}>
                <UserRound size={28} strokeWidth={1.5} />
              </div>
              <span className="placeholder-tag">Principal&apos;s Message</span>
              <h3>Learning, Growing &amp; Achieving</h3>
              <p>
                Every child deserves to feel supported, valued, and inspired to
                achieve their best through active participation, thoughtful
                guidance, and opportunities beyond textbooks.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 9, 10 & 11. Management, Leadership & Achievements Placeholders */}
      <section className="section section-light">
        <div className="container editorial-grid-3">
          <article className="editorial-panel">
            <span className="placeholder-tag">Management Team</span>
            <h3>Governance &amp; Oversight</h3>
            <p>
              Names, roles, and verified photographs of the school management
              committee will be added here once officially provided.
            </p>
          </article>

          <article className="editorial-panel">
            <span className="placeholder-tag">School Leadership</span>
            <h3>Academic Coordinators</h3>
            <p>
              Verified profiles of heads of department and academic coordinators
              will be published here without invented titles or credentials.
            </p>
          </article>

          <article className="editorial-panel">
            <span className="placeholder-tag">Our Achievements</span>
            <h3>Institutional Milestones</h3>
            <p>
              Official recognitions, accreditations, and student honours will be
              documented here once confirmed by the school administration.
            </p>
          </article>
        </div>
      </section>

      {/* 12. Why Choose Us */}
      <section className="section">
        <div className="container editorial-grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow">Why Choose Us</span>
            <h2>A Trusted Choice for Families</h2>
            <div className="accent-line" />
            <p>
              Choosing a school is one of the most important decisions for a
              family. We focus on clarity, care, and strong foundational habits
              at every stage.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/admissions" className="btn btn-primary">
                Explore Admissions
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="editorial-panel editorial-panel--ivory">
            <ul className="clean-list">
              {WHY_US.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
