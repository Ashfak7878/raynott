import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import campusExterior from '../assets/campus-exterior.jpg';
import classroomLearning from '../assets/classroom-learning.jpg';
import schoolLibrary from '../assets/school-library.jpg';
import heroStudents from '../assets/hero-students.jpg';

const CATEGORIES = [
  'All',
  'Campus',
  'Classrooms',
  'Sports',
  'Cultural',
  'Student Activities',
];

const GALLERY_ITEMS = [
  { id: 1, title: 'Main Academic Building', category: 'Campus', image: campusExterior },
  { id: 2, title: 'Collaborative Science Session', category: 'Classrooms', image: classroomLearning },
  { id: 3, title: 'Quiet Study at the Library', category: 'Student Activities', image: schoolLibrary },
  { id: 4, title: 'Campus Walkway & Students', category: 'Campus', image: heroStudents },
  { id: 5, title: 'Athletics & Campus Spirit', category: 'Sports', image: heroStudents },
  { id: 6, title: 'Creative & Cultural Gathering', category: 'Cultural', image: schoolLibrary },
];

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  function showPrev() {
    setLightboxIndex((prev) =>
      prev === 0 ? visibleItems.length - 1 : prev - 1
    );
  }

  function showNext() {
    setLightboxIndex((prev) =>
      prev === visibleItems.length - 1 ? 0 : prev + 1
    );
  }

  const activePhoto =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      <PageBanner
        breadcrumb="Gallery"
        eyebrow="Photo Gallery"
        title="Moments Across Raynott Campus"
        subtitle="Filter photographs by category and click any image to view it up close."
      />

      <section className="section section-light">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Gallery categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? 'filter-btn--active' : ''}`}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-full-grid">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxIndex(idx)}
              >
                <img src={item.image} alt={item.title} />
                <div className="gallery-card__caption">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={activePhoto.image} alt={activePhoto.title} />
            <div className="lightbox__bar">
              <div>
                <strong style={{ display: 'block' }}>{activePhoto.title}</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-gold)' }}>
                  {activePhoto.category} ({lightboxIndex + 1} / {visibleItems.length})
                </span>
              </div>
              <div className="lightbox__controls">
                <button type="button" className="nav-search-btn" onClick={showPrev} aria-label="Previous image">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" className="nav-search-btn" onClick={showNext} aria-label="Next image">
                  <ChevronRight size={18} />
                </button>
                <button type="button" className="nav-search-btn" onClick={() => setLightboxIndex(null)} aria-label="Close lightbox">
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GalleryPage;
