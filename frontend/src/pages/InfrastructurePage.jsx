import PageBanner from '../components/PageBanner.jsx';
import campusExterior from '../assets/campus-exterior.jpg';
import classroomLearning from '../assets/classroom-learning.jpg';
import schoolLibrary from '../assets/school-library.jpg';
import heroStudents from '../assets/hero-students.jpg';

const SPACES = [
  {
    title: 'School Campus',
    image: campusExterior,
    desc: 'Thoughtfully planned campus grounds combining bright academic blocks, landscaped walkways, and calm spaces where students can focus and thrive.',
  },
  {
    title: 'Smart Classrooms',
    image: classroomLearning,
    desc: 'Well-lit, ventilated classrooms equipped to support visual explanation, collaborative seating, and interactive learning experiences.',
  },
  {
    title: 'Library',
    image: schoolLibrary,
    desc: 'A welcoming reading and research space offering quiet study tables and curated reading materials to nurture lifelong curiosity.',
  },
  {
    title: 'Science & Computer Laboratories',
    image: classroomLearning,
    desc: 'Dedicated practical spaces where students experiment safely, test hypotheses, and build essential digital and analytical skills.',
  },
  {
    title: 'Sports Ground & Activity Rooms',
    image: heroStudents,
    desc: 'Open areas for athletics and teamwork alongside dedicated rooms for music, art, dance, and club activities.',
  },
];

const SUPPORT_INFRA = [
  { title: 'Auditorium', text: 'Designed to host school assemblies, cultural programmes, guest talks, and annual celebrations.' },
  { title: 'Transport Facilities', text: 'Structured bus routes and supervision guidelines (exact route details to be confirmed by school).' },
  { title: 'Safety & Security', text: 'Monitored campus entry, visitor verification protocols, and clear student safety procedures.' },
];

function InfrastructurePage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Infrastructure"
        eyebrow="Infrastructure"
        title="Spaces Built for Focused, Joyful Learning"
        subtitle="Explore the academic, creative, athletic, and safety environments designed to support every learner at Raynott International School."
      />

      <section className="section">
        <div className="container">
          {SPACES.map((space, i) => (
            <div
              key={space.title}
              className={`showcase-row ${i % 2 === 1 ? 'showcase-row--reverse' : ''}`}
            >
              <div className="showcase-row__media">
                <img src={space.image} alt={space.title} />
              </div>
              <div className="showcase-row__body">
                <span className="section-eyebrow">Campus Space 0{i + 1}</span>
                <h2>{space.title}</h2>
                <div className="accent-line" />
                <p>{space.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-light">
        <div className="container editorial-grid-3">
          {SUPPORT_INFRA.map((item) => (
            <article key={item.title} className="editorial-panel editorial-panel--navy-top">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default InfrastructurePage;
