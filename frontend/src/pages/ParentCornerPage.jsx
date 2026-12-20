import { Link } from 'react-router-dom';
import {
  CreditCard,
  CalendarCheck,
  TrendingUp,
  ClipboardList,
  BookOpen,
  FileText,
  Clock,
  Users,
  Bus,
  ArrowRight,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';

const PARENT_RESOURCES = [
  { icon: CreditCard, title: 'Fee Payment', text: 'Placeholder guide for online fee payments once a payment gateway is integrated.' },
  { icon: CalendarCheck, title: 'Attendance Information', text: 'Attendance summaries and leave-request guidance accessible via Parent Login.' },
  { icon: TrendingUp, title: 'Academic Progress', text: 'Term updates and learning observations shared regularly with parents.' },
  { icon: ClipboardList, title: 'Examination Results', text: 'Official assessment reports released through the parent portal.' },
  { icon: BookOpen, title: 'Homework', text: 'Daily assignments and reading reminders organised by grade.' },
  { icon: FileText, title: 'School Circulars', text: 'Official notices, holiday reminders, and event letters.' },
  { icon: Clock, title: 'Timetable', text: 'Current class schedules and activity periods for each section.' },
  { icon: Users, title: 'Parent-Teacher Meetings', text: 'Scheduled PTM dates and appointment guidelines.' },
  { icon: Bus, title: 'Transport Information', text: 'Bus route schedules and pickup/drop guidance (details placeholder).' },
];

function ParentCornerPage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Parent Corner"
        eyebrow="Parent Corner"
        title="Partnering With Families Every Step"
        subtitle="Quick access to school circulars, fee guidance, academic updates, and the Parent Portal login."
      />

      <section className="section section-light">
        <div className="container">
          <div className="editorial-panel editorial-panel--navy-top" style={{ marginBottom: '2.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div>
              <h3>Parent Portal Sign In</h3>
              <p>Access personalised attendance, circulars, and progress updates.</p>
            </div>
            <Link to="/login/parent" className="btn btn-gold">
              Go to Parent Login
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="editorial-grid-3">
            {PARENT_RESOURCES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="editorial-panel">
                  <Icon size={22} strokeWidth={1.6} className="panel-icon" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ParentCornerPage;
