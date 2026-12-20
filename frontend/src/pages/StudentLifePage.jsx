import {
  Users,
  Compass,
  Award,
  Shield,
  Trophy,
  Palette,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import heroStudents from '../assets/hero-students.jpg';
import schoolLibrary from '../assets/school-library.jpg';

const PILLARS = [
  { icon: Sparkles, title: 'Student Activities', text: 'Regular workshops, quizzes, assemblies, and creative afternoons across all grades.' },
  { icon: Compass, title: 'Clubs & Societies', text: 'Spaces to pursue reading, science, arts, debate, and environmental awareness.' },
  { icon: Award, title: 'Student Leadership', text: 'Class representatives and volunteer roles that build responsibility and initiative.' },
  { icon: Shield, title: 'House System', text: 'Friendly teamwork across school houses encouraging sportsmanship and belonging.' },
  { icon: Trophy, title: 'Sports', text: 'Athletics, indoor games, and team sports promoting discipline and resilience.' },
  { icon: Palette, title: 'Arts & Culture', text: 'Drawing, music, dance, theatre, and cultural expression woven into school life.' },
  { icon: HeartHandshake, title: 'Community Engagement', text: 'Kindness drives and awareness projects connecting students with society.' },
  { icon: Users, title: 'Personal Development', text: 'Communication, empathy, time management, and confidence built every day.' },
];

function StudentLifePage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Student Life"
        eyebrow="Student Life"
        title="Discover. Participate. Excel."
        subtitle="School life at Raynott extends well beyond lessons — fostering friendships, confidence, creativity, and character."
      />

      <section className="section">
        <div className="container">
          <div className="showcase-row">
            <div className="showcase-row__media">
              <img src={heroStudents} alt="Students walking together on campus" />
            </div>
            <div className="showcase-row__body">
              <span className="section-eyebrow">Campus Culture</span>
              <h2>Warmth, Respect, and Shared Discovery</h2>
              <div className="accent-line" />
              <p>
                Students thrive when they feel known and encouraged. Our daily
                routine blends focused study with opportunities to collaborate,
                lead peers, explore creative talents, and celebrate effort.
              </p>
            </div>
          </div>

          <div className="showcase-row showcase-row--reverse">
            <div className="showcase-row__media">
              <img src={schoolLibrary} alt="Students studying in library" />
            </div>
            <div className="showcase-row__body">
              <span className="section-eyebrow">Quiet Confidence</span>
              <h2>Learning How to Learn Together</h2>
              <div className="accent-line" />
              <p>
                Whether preparing a group presentation or reading independently
                in the library, students develop habits of curiosity, focus, and
                mutual respect.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container editorial-grid-4">
          {PILLARS.map((item) => {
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
      </section>
    </div>
  );
}

export default StudentLifePage;
