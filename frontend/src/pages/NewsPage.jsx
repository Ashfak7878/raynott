import { useState } from 'react';
import PageBanner from '../components/PageBanner.jsx';

const FILTERS = ['All', 'Announcements', 'Events', 'Examinations', 'Admissions', 'Notices'];

const ARTICLES = [
  {
    category: 'Admissions',
    date: 'Demonstration Entry — Date TBA',
    title: 'Sample Admission Enquiry Window Announcement',
    body: 'Families seeking guidance on upcoming academic sessions are invited to explore the Admissions page or book a campus visit.',
  },
  {
    category: 'Announcements',
    date: 'Demonstration Entry — Date TBA',
    title: 'Sample Term Orientation Reminder',
    body: 'Placeholder notice showing how school-wide announcements and parent reminders will be published on this page.',
  },
  {
    category: 'Events',
    date: 'Demonstration Entry — Date TBA',
    title: 'Sample Annual Science & Innovation Showcase',
    body: 'Demonstration article describing how student exhibitions and cultural gatherings will be featured once verified.',
  },
  {
    category: 'Examinations',
    date: 'Demonstration Entry — Date TBA',
    title: 'Sample Assessment Schedule Publication',
    body: 'Placeholder entry illustrating how term examination timetables and guidelines will be shared with parents and students.',
  },
  {
    category: 'Notices',
    date: 'Demonstration Entry — Date TBA',
    title: 'Sample Circular: Campus Timing Update',
    body: 'Important operational circulars and holiday notices will appear here after official confirmation from the school office.',
  },
];

function NewsPage() {
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === filter);

  return (
    <div>
      <PageBanner
        breadcrumb="News & Updates"
        eyebrow="News & Updates"
        title="School Announcements & Latest News"
        subtitle="Stay informed with demonstration notices, upcoming events, examination updates, and admission announcements."
      />

      <section className="section section-light">
        <div className="container">
          <div className="filter-bar">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-btn ${filter === item ? 'filter-btn--active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="editorial-grid-2">
            {visible.map((article) => (
              <article key={article.title} className="editorial-panel editorial-panel--navy-top">
                <span className="placeholder-tag">{article.category} · {article.date}</span>
                <h3>{article.title}</h3>
                <p>{article.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewsPage;
