import { Link } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  Clock,
  ClipboardCheck,
  Award,
  Compass,
  Bell,
  Laptop,
  ArrowRight,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';

const STUDENT_RESOURCES = [
  { icon: Laptop, title: 'Learning Resources', text: 'Guided study tools, subject notes, and revision materials.' },
  { icon: BookOpen, title: 'Homework', text: 'Upcoming assignments and submission dates organised by class.' },
  { icon: FileText, title: 'Study Materials', text: 'Worksheets, reading lists, and reference guides.' },
  { icon: Clock, title: 'Timetable', text: 'Daily period schedules including laboratory and sports hours.' },
  { icon: ClipboardCheck, title: 'Examination Information', text: 'Assessment schedules, syllabus scope, and preparation tips.' },
  { icon: Award, title: 'Results', text: 'Term performance summaries accessed through Student Login.' },
  { icon: Compass, title: 'Activities', text: 'Upcoming clubs, competitions, house events, and excursions.' },
  { icon: Bell, title: 'Announcements', text: 'Important student notices and calendar reminders.' },
];

function StudentCornerPage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Student Corner"
        eyebrow="Student Corner"
        title="Tools & Resources for Confident Learners"
        subtitle="Stay organised with homework reminders, timetables, study guides, and the Student Portal."
      />

      <section className="section section-light">
        <div className="container">
          <div className="editorial-panel editorial-panel--gold-top" style={{ marginBottom: '2.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div>
              <h3>Student Portal Sign In</h3>
              <p>Sign in with your school-issued user ID to view personalised resources.</p>
            </div>
            <Link to="/login/student" className="btn btn-primary">
              Go to Student Login
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="editorial-grid-4">
            {STUDENT_RESOURCES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="editorial-panel editorial-panel--ivory">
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

export default StudentCornerPage;
