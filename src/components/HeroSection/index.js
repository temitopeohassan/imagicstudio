import { Link } from 'react-router-dom';
import '../../assets/css/theme.css';

const CAPABILITIES = [
  { name: 'Digital Marketing', tag: 'SEO / SOCIAL / PPC' },
  { name: 'Web Design & Development', tag: 'CUSTOM BUILDS' },
  { name: 'Software Development', tag: 'PRODUCT ENGINEERING' },
  { name: 'Mobile Apps', tag: 'iOS / ANDROID' },
  { name: 'E-commerce', tag: 'WEB & MOBILE' },
  { name: 'Blockchain & Web3', tag: 'SMART CONTRACTS / NFTS' },
];

function HeroSection() {
  return (
    <section className="img-root imhero">
      <div className="img-container imhero-grid">
        <div>
          <span className="img-eyebrow img-eyebrow--on-ink">Lagos, Nigeria · Est. 2004</span>
          <h1>One studio. Every discipline your product actually needs.</h1>
          <p className="imhero-sub">
            iMagic Studio designs, builds, markets, and maintains digital products for
            businesses across Nigeria and beyond — so you're not stitching together five
            different vendors to launch one idea.
          </p>
          <div className="imhero-cta">
            <Link to="/quote" className="img-btn img-btn--brand">Request a quote</Link>
            <Link to="/services" className="img-btn img-btn--ghost-on-ink">See what we build</Link>
          </div>

          <div className="imhero-stats">
            <div className="imhero-stat">
              <b>20+</b>
              <span>Years in operation</span>
            </div>
            <div className="imhero-stat">
              <b>9</b>
              <span>Service disciplines under one roof</span>
            </div>
            <div className="imhero-stat">
              <b>1</b>
              <span>Team, from discovery to deployment</span>
            </div>
          </div>
        </div>

        <div className="imcap-panel">
          <div className="imcap-panel-head">
            <span>CAPABILITIES</span>
            <span className="imcap-dot" />
          </div>
          <ul className="imcap-list">
            {CAPABILITIES.map((c) => (
              <li key={c.name}>
                {c.name}
                <em>{c.tag}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
