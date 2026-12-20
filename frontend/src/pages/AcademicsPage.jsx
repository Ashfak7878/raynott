import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Clock,
  FileText,
  ClipboardCheck,
  Laptop,
  Layers,
  FlaskConical,
  Compass,
  Users,
  HeartHandshake,
  Sparkles,
  Languages,
  BookMarked,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import classroomLearning from '../assets/classroom-learning.jpg';
import schoolLibrary from '../assets/school-library.jpg';

const STAGES = [
  {
    level: 'Early Years',
    title: 'Pre-Primary Education',
    focus: 'Play-based discovery, early speech, phonics, motor skills, and social warmth.',
  },
  {
    level: 'Grades 1 – 5',
    title: 'Primary Education',
    focus: 'Strong literacy, numeracy, environmental awareness, arts, and guided curiosity.',
  },
  {
    level: 'Grades 6 – 8',
    title: 'Middle School',
    focus: 'Analytical thinking, subject depth, science inquiry, and collaborative projects.',
  },
  {
    level: 'Grades 9 – 10',
    title: 'Secondary Education',
    focus: 'Structured board readiness, concept clarity, study discipline, and mentoring.',
  },
  {
    level: 'Grades 11 – 12',
    title: 'Senior Secondary Education',
    focus: 'Specialised academic streams, independent research, and future-pathway guidance.',
  },
];

const FEATURES = [
  { icon: BookOpen, title: 'Curriculum Overview', text: 'Clear, progressive framework building from foundational concepts to deeper application.' },
  { icon: FileText, title: 'Class-wise Syllabus', text: 'Structured term-wise syllabus outlines (official PDFs to be attached by school).' },
  { icon: Layers, title: 'Subject-wise Learning', text: 'Balanced exposure across languages, mathematics, sciences, humanities, and arts.' },
  { icon: Calendar, title: 'Academic Calendar', text: 'Annual overview of terms, holidays, assessments, and key school events.' },
  { icon: Clock, title: 'Daily Timetable', text: 'Well-paced schedule balancing academic periods, breaks, labs, and activities.' },
  { icon: ClipboardCheck, title: 'Examination Schedules', text: 'Transparent assessment calendar shared in advance with students and families.' },
  { icon: TrendingUp, title: 'Assessment Methodology', text: 'Continuous feedback combining observations, projects, quizzes, and written reviews.' },
  { icon: BookMarked, title: 'Homework & Assignments', text: 'Purposeful practice designed to reinforce concepts without unnecessary overload.' },
  { icon: Laptop, title: 'Digital Learning', text: 'Thoughtful classroom technology supporting visual understanding and research.' },
  { icon: Sparkles, title: 'Activity-Based Learning', text: 'Interactive tasks that turn abstract lessons into memorable experiences.' },
  { icon: FlaskConical, title: 'Project-Based Learning', text: 'Team and individual projects encouraging planning, problem-solving, and presentation.' },
  { icon: Compass, title: 'Experiential Learning', text: 'Hands-on experiments, demonstrations, and real-world learning connections.' },
  { icon: Users, title: 'Individual Attention', text: 'Supportive mentoring that recognises each student’s pace and strengths.' },
  { icon: HeartHandshake, title: 'Remedial Classes', text: 'Extra reinforcement sessions for learners who benefit from closer guidance.' },
  { icon: Sparkles, title: 'Advanced Learning Programmes', text: 'Enrichment challenges for students eager to explore topics more deeply.' },
  { icon: Languages, title: 'Language Development', text: 'Structured focus on listening, speaking, vocabulary, and confident expression.' },
  { icon: BookOpen, title: 'Reading & Writing Programmes', text: 'Library-supported habits that build comprehension, clarity, and imagination.' },
  { icon: TrendingUp, title: 'Academic Progress Tracking', text: 'Regular reviews and parent updates to celebrate growth and identify needs early.' },
];

function AcademicsPage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Academics"
        eyebrow="Academics"
        title="Academic Excellence for Every Learner"
        subtitle="A thoughtful, progressive curriculum designed to build strong fundamentals, curiosity, and confidence across every stage of school life."
      />

      {/* Educational Stages */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Educational Stages</span>
            <h2>Structured Growth From Early Years to Senior Secondary</h2>
            <div className="accent-line" />
          </div>

          <div className="editorial-grid-3">
            {STAGES.map((stage) => (
              <article key={stage.title} className="editorial-panel editorial-panel--navy-top">
                <span className="placeholder-tag">{stage.level}</span>
                <h3>{stage.title}</h3>
                <p>{stage.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Split */}
      <section className="section section-light">
        <div className="container">
          <div className="showcase-row">
            <div className="showcase-row__media">
              <img src={classroomLearning} alt="Students engaged in project-based science learning" />
            </div>
            <div className="showcase-row__body">
              <span className="section-eyebrow">Classroom Approach</span>
              <h2>Active, Concept-Driven Teaching</h2>
              <div className="accent-line" />
              <p>
                Rather than relying solely on passive listening, lessons invite
                students to observe, question, collaborate, and apply new ideas.
                This builds genuine understanding and lasting confidence.
              </p>
            </div>
          </div>

          <div className="showcase-row showcase-row--reverse">
            <div className="showcase-row__media">
              <img src={schoolLibrary} alt="Students reading in the school library" />
            </div>
            <div className="showcase-row__body">
              <span className="section-eyebrow">Literacy &amp; Inquiry</span>
              <h2>Building Strong Reading &amp; Research Habits</h2>
              <div className="accent-line" />
              <p>
                Dedicated library time, structured writing exercises, and
                guided research projects help learners read deeply, think
                critically, and express ideas with clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 18 Academic Features */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Academic Framework</span>
            <h2>How We Support Every Student&apos;s Progress</h2>
            <div className="accent-line" />
          </div>

          <div className="editorial-grid-3">
            {FEATURES.map((item) => {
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

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/admissions" className="btn btn-gold">
              Begin Admission Enquiry
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AcademicsPage;
