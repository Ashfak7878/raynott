import {
  Bus,
  BookOpen,
  Laptop,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  Droplets,
  Sparkles,
  Trophy,
  Monitor,
  Users,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';

const FACILITIES = [
  { icon: Bus, title: 'Transportation', text: 'Safe, organised transport arrangements covering key local routes (details placeholder).' },
  { icon: BookOpen, title: 'Library', text: 'Calm reading environment supporting research, storytelling, and independent study.' },
  { icon: Laptop, title: 'Computer Education', text: 'Guided digital literacy, typing, logic, and age-appropriate technology skills.' },
  { icon: FlaskConical, title: 'Science Laboratories', text: 'Practical experimentation spaces for physics, chemistry, and biology inquiry.' },
  { icon: HeartPulse, title: 'Medical Support', text: 'First-aid readiness and prompt communication with parents whenever needed.' },
  { icon: ShieldCheck, title: 'Security', text: 'Controlled campus access, visitor logging, and attentive staff supervision.' },
  { icon: Droplets, title: 'Drinking Water', text: 'Clean, accessible, and regularly maintained drinking water stations across campus.' },
  { icon: Sparkles, title: 'Hygiene & Sanitation', text: 'Clean washrooms and everyday hygiene practices supported across every wing.' },
  { icon: Trophy, title: 'Sports', text: 'Physical education, team games, and movement activities building fitness and teamwork.' },
  { icon: Monitor, title: 'Digital Learning', text: 'Interactive classroom aids that complement textbooks and hands-on discussion.' },
  { icon: Users, title: 'Student Support', text: 'Guidance, counselling readiness, and attentive care for every child’s well-being.' },
];

function FacilitiesPage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Facilities"
        eyebrow="Facilities"
        title="Everyday Care & Essential Student Support"
        subtitle="From clean, safe campus essentials to digital and laboratory resources, every facility is maintained to support student comfort and growth."
      />

      <section className="section section-light">
        <div className="container editorial-grid-3">
          {FACILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="editorial-panel editorial-panel--gold-top">
                <Icon size={24} strokeWidth={1.6} className="panel-icon" />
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

export default FacilitiesPage;
