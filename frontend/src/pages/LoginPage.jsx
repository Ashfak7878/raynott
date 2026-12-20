import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  Mail,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import SchoolLogo from '../components/SchoolLogo.jsx';
import campusExterior from '../assets/campus-exterior.jpg';
import { SCHOOL_INFO } from '../data/navigation.js';
import { api } from '../services/api.js';
import './LoginPage.css';

const ROLE_CONFIG = {
  parent: {
    label: 'Parent',
    title: 'Parent Portal Sign In',
    subtitle: 'Stay connected with attendance, circulars, fee updates, and academic progress.',
    visualTitle: 'Partnering With Families Every Day',
    visualText:
      'Access real-time updates, school announcements, meeting schedules, and everything you need to support your child’s learning journey.',
    perks: [
      'Attendance summaries & school circulars',
      'Academic progress reports & PTM updates',
      'Fee status & transport information',
    ],
  },
  student: {
    label: 'Student',
    title: 'Student Portal Sign In',
    subtitle: 'Sign in with your school email to access resources, homework, and schedules.',
    visualTitle: 'Your Learning Hub, All in One Place',
    visualText:
      'Organise daily assignments, review class timetables, check examination dates, and explore study materials with ease.',
    perks: [
      'Daily homework & study materials',
      'Class timetables & exam schedules',
      'Club updates & school announcements',
    ],
  },
  staff: {
    label: 'Staff',
    title: 'Staff Portal Sign In',
    subtitle: 'Dedicated workspace for educators and school administration.',
    visualTitle: 'Supporting Dedicated Educators',
    visualText:
      'Coordinate lessons, manage classroom schedules, and access school communication tools securely from one portal.',
    perks: [
      'Class schedules & academic calendars',
      'Student progress & attendance tools',
      'Internal notices & coordination',
    ],
  },
};

function LoginPage({ role = 'parent' }) {
  const info = ROLE_CONFIG[role] || ROLE_CONFIG.parent;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await api.login({ email, password, role });
      if (remember && result.token) {
        localStorage.setItem('raynott_token', result.token);
      }
      setUser(result.user);
    } catch (err) {
      setError(
        err.message ||
          'Unable to sign in right now. Please check your credentials and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-shell">
      {/* Left Branded Editorial Panel */}
      <aside className="login-visual">
        <img src={campusExterior} alt="Raynott International School campus" className="login-visual__img" />
        <div className="login-visual__overlay" aria-hidden="true" />

        <div className="login-visual__top">
          <SchoolLogo light />
        </div>

        <div className="login-visual__body">
          <span className="login-visual__eyebrow">{info.label} Portal</span>
          <h2>{info.visualTitle}</h2>
          <p>{info.visualText}</p>
          <ul className="login-perks">
            {info.perks.map((perk) => (
              <li key={perk}>
                <ShieldCheck size={17} />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="login-visual__footer">
          © {new Date().getFullYear()} Raynott International School. Need help? Call {SCHOOL_INFO.phone}.
        </div>
      </aside>

      {/* Right Sign-In Card */}
      <main className="login-panel">
        <div className="login-card">
          {/* Quick Role Switcher Tabs */}
          <div className="login-role-tabs" role="tablist" aria-label="Select portal">
            {Object.entries(ROLE_CONFIG).map(([key, cfg]) => (
              <Link
                key={key}
                to={`/login/${key}`}
                onClick={() => {
                  setError('');
                  setUser(null);
                }}
                className={`login-role-tab ${role === key ? 'login-role-tab--active' : ''}`}
              >
                {cfg.label}
              </Link>
            ))}
          </div>

          <div className="login-card__header">
            <span className="section-eyebrow">Secure Sign In</span>
            <h1>{info.title}</h1>
            <p>{info.subtitle}</p>
          </div>

          {user ? (
            <div className="form-success-box">
              <CheckCircle2 size={26} style={{ marginBottom: '0.5rem' }} />
              <h3>Signed In Successfully</h3>
              <p>
                Welcome back, <strong>{user.name}</strong> ({user.role}). You are
                now signed in to the Raynott International School portal.
              </p>
              <Link to="/" className="btn btn-outline btn-sm" style={{ marginTop: '1rem' }}>
                Return to Homepage
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && <div className="api-error-box">{error}</div>}

              <div className="form-field">
                <label htmlFor="loginEmail">Email Address / User ID</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon-left" />
                  <input
                    id="loginEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@raynottinfo.com"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="loginPassword">Password</label>
                <div className="input-with-icon">
                  <Lock size={16} className="input-icon-left" />
                  <input
                    id="loginPassword"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    style={{ paddingRight: '2.5rem' }}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="remember-check">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <Link to="/contact" style={{ color: 'var(--color-royal)', fontWeight: 500 }}>
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                disabled={loading}
                style={{ width: '100%' }}
              >
                {loading ? 'Signing in...' : `Sign In as ${info.label}`}
              </button>
            </form>
          )}

          <div className="login-help">
            Need account help? Call <a href={`tel:${SCHOOL_INFO.phone}`}>{SCHOOL_INFO.phone}</a> or email{' '}
            <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link to="/" className="login-back">
              <ArrowLeft size={15} />
              Back to Homepage
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
