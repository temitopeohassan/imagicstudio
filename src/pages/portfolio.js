import { useCallback, useState } from 'react';
import '../assets/css/theme.css';
import { Link } from 'react-router-dom';
import ProjectModal from '../components/ProjectModal';
import projectTypes from '../components/PortfolioTypes';
import projects from '../data/projects';

// Only projects whose type is registered can be rendered.
const shownProjects = projects.filter((p) => {
  if (projectTypes[p.type]) return true;
  if (import.meta.env.DEV) console.warn(`Portfolio: unknown type "${p.type}" on project "${p.id}"`);
  return false;
});

// Filter buttons: registry order, only types that have projects.
const typesInUse = Object.keys(projectTypes).filter((t) =>
  shownProjects.some((p) => p.type === t)
);

const Portfolio = () => {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState('all');
  const closeModal = useCallback(() => setActive(null), []);

  const visible = filter === 'all' ? shownProjects : shownProjects.filter((p) => p.type === filter);

  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">Portfolio</span>
          <h1>Recent sites we've designed and built</h1>
          <p className="imbanner-crumbs"><Link to="/">Home</Link> / Portfolio</p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container">
          <div className="img-section-head">
            <span className="img-eyebrow">Selected work</span>
            <h2>Live projects for real businesses</h2>
            <p>
              Company sites, e-commerce stores and brand refreshes — each one live and
              working for the client today. Click any project to see the details.
            </p>
          </div>

          <div className="imblog-filters" role="group" aria-label="Filter projects by service">
            {[['all', 'All'], ...typesInUse.map((t) => [t, projectTypes[t].label])].map(([key, label]) => (
              <button
                type="button"
                key={key}
                className={`imblog-filter${filter === key ? ' active' : ''}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="imwork-grid">
            {visible.map((p) => {
              const { Card } = projectTypes[p.type];
              return <Card key={p.id} project={p} onOpen={() => setActive(p)} />;
            })}
          </div>

          <ProjectModal project={active} onClose={closeModal} />

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <p style={{ color: 'var(--muted-on-paper)', marginBottom: 24 }}>
              Want something like this for your business?
            </p>
            <Link to="/quote" className="img-btn img-btn--ghost-on-paper">Request a quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
