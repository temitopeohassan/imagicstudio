// Card and pop-up content for `type: 'website'` portfolio projects:
// browser-chrome screenshot, description and a "Visit site" link.

const displayUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

export const WebsiteCard = ({ project: p, onOpen }) => (
  <button
    type="button"
    className="imwork-card"
    onClick={onOpen}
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
);

export const WebsiteDetail = ({ project: p, titleId }) => (
  <>
    <div className="immodal-image">
      <img src={p.image} alt={`${p.name} website screenshot`} />
    </div>
    <div className="immodal-body">
      <span className="imservice-tag">{p.kicker} · {p.year}</span>
      <h2 id={titleId}>{p.name}</h2>
      <p>{p.description}</p>
      <a
        className="img-btn img-btn--brand"
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit site ↗
      </a>
    </div>
  </>
);
