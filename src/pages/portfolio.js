import { useCallback, useState } from 'react';
import '../assets/css/theme.css';
import { Link } from 'react-router-dom';
import ProjectModal from '../components/ProjectModal';
import projects from '../data/projects';

const displayUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const Portfolio = () => {
  const [active, setActive] = useState(null);
  const closeModal = useCallback(() => setActive(null), []);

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

          <div className="imwork-grid">
            {projects.map((p) => (
              <button
                type="button"
                className="imwork-card"
                key={p.id}
                onClick={() => setActive(p)}
                aria-label={`Open case study: ${p.name}`}
              >
                <div className="imwork-chrome" aria-hidden="true">
                  <span /><span /><span />
                  <em>{displayUrl(p.url)}</em>
                </div>
                <div className="imwork-shot">
                  <img src={p.image} alt={`${p.name} website screenshot`} loading="lazy" />
                </div>
                <div className="imwork-body">
                  <span className="imservice-tag">{p.kicker} · {p.year}</span>
                  <h4>{p.name}</h4>
                  <p>{p.description}</p>
                  <span className="imwork-visit">View project →</span>
                </div>
              </button>
            ))}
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
