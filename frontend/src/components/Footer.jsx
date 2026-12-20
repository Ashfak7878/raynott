import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import SchoolLogo from './SchoolLogo.jsx';
import { SCHOOL_INFO } from '../data/navigation.js';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <SchoolLogo light />
          <p className="footer-brand__desc">
            Inspiring young minds and building global leaders through academic
            excellence, character development, creativity, and meaningful
            learning experiences.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/infrastructure">Infrastructure</Link></li>
            <li><Link to="/facilities">Facilities</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/news">News &amp; Updates</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Academics &amp; Portals</h4>
          <ul>
            <li><Link to="/academics">Academic Programmes</Link></li>
            <li><Link to="/student-life">Student Life</Link></li>
            <li><Link to="/activities">Activities &amp; Events</Link></li>
            <li><Link to="/parent-corner">Parent Corner</Link></li>
            <li><Link to="/student-corner">Student Corner</Link></li>
            <li><Link to="/careers">Careers</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Admissions</h4>
          <ul>
            <li><Link to="/admissions">Admission Open</Link></li>
            <li><Link to="/admissions#apply">Online Admission Form</Link></li>
            <li><Link to="/admissions#fees">Fee Structure</Link></li>
            <li><Link to="/admissions#visit">Book a Campus Visit</Link></li>
            <li><Link to="/login/parent">Parent Login</Link></li>
            <li><Link to="/login/student">Student Login</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={15} />
              <span>{SCHOOL_INFO.address}</span>
            </li>
            <li>
              <Phone size={15} />
              <span>{SCHOOL_INFO.phone}</span>
            </li>
            <li>
              <Mail size={15} />
              <span>{SCHOOL_INFO.email}</span>
            </li>
            <li>
              <MessageCircle size={15} />
              <a href={SCHOOL_INFO.whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp Enquiry
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>
            © {new Date().getFullYear()} Raynott International School. All rights
            reserved.
          </p>
          <div className="footer-bottom__links">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
