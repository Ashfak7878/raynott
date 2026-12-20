import PageBanner from '../components/PageBanner.jsx';
import campusExterior from '../assets/campus-exterior.jpg';
import classroomLearning from '../assets/classroom-learning.jpg';
import schoolLibrary from '../assets/school-library.jpg';
import heroStudents from '../assets/hero-students.jpg';

const EVENTS = [
  { title: 'Annual Day', date: 'Date TBA (Sample)', image: campusExterior, text: 'Celebration bringing together student performances, music, drama, and community spirit.' },
  { title: 'Sports Day', date: 'Date TBA (Sample)', image: heroStudents, text: 'Track events, team games, and enthusiastic house participation promoting sportsmanship.' },
  { title: 'Cultural Events', date: 'Date TBA (Sample)', image: schoolLibrary, text: 'Festivals and assemblies celebrating heritage, diversity, music, and dance.' },
  { title: 'Science Exhibition', date: 'Date TBA (Sample)', image: classroomLearning, text: 'Hands-on student models, live demonstrations, and curiosity-led experiments.' },
  { title: 'Arts Competition', date: 'Date TBA (Sample)', image: classroomLearning, text: 'Drawing, painting, craft, and visual expression across age groups.' },
  { title: 'Educational Trips', date: 'Date TBA (Sample)', image: campusExterior, text: 'Guided excursions connecting classroom topics with real-world observation.' },
  { title: 'Independence Day', date: '15 August (Annual)', image: heroStudents, text: 'Respectful campus commemoration reflecting on unity, freedom, and civic responsibility.' },
  { title: 'Republic Day', date: '26 January (Annual)', image: campusExterior, text: 'Annual programme celebrating constitutional values and student leadership.' },
  { title: 'Literary Activities', date: 'Ongoing (Sample)', image: schoolLibrary, text: 'Debates, storytelling, essay writing, and recitation sessions building expression.' },
  { title: 'School Celebrations', date: 'Throughout Year', image: heroStudents, text: 'Meaningful gatherings recognising milestones, kindness, and teamwork.' },
];

function ActivitiesPage() {
  return (
    <div>
      <PageBanner
        breadcrumb="Activities & Events"
        eyebrow="Activities & Events"
        title="Experiences That Inspire Every Student"
        subtitle="Demonstration event calendar highlighting the annual celebrations, competitions, and excursions that enrich campus life."
      />

      <section className="section section-light">
        <div className="container">
          <div className="api-note">
            All event dates marked <strong>Sample / TBA</strong> are placeholders
            until the official annual school calendar is provided.
          </div>

          <div className="editorial-grid-3">
            {EVENTS.map((ev) => (
              <article key={ev.title} className="news-card">
                <div className="news-card__img">
                  <img src={ev.image} alt={ev.title} />
                </div>
                <div className="news-card__body">
                  <span className="news-card__meta">{ev.date}</span>
                  <h3>{ev.title}</h3>
                  <p>{ev.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ActivitiesPage;
