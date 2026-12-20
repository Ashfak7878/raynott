import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageBanner.css';

function PageBanner({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="page-banner">
      <div className="container page-banner__inner">
        {breadcrumb && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>{breadcrumb}</span>
          </nav>
        )}
        <span className="section-eyebrow page-banner__eyebrow">{eyebrow}</span>
        <h1 className="page-banner__title">{title}</h1>
        <div className="accent-line" />
        {subtitle && <p className="page-banner__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageBanner;
