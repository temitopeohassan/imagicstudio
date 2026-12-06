import '../assets/css/theme.css';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    tag: 'GROWTH',
    title: 'Digital Marketing',
    body: 'SEO, social media marketing, pay-per-click advertising, and email campaigns run from one strategy — so every channel is pulling toward the same goal instead of competing for budget.',
  },
  {
    tag: 'WEB',
    title: 'Website Design & Development',
    body: 'Custom websites built on modern technology and tailored to your business, not a recycled theme. Fast, responsive, and designed to convert visitors into customers.',
  },
  {
    tag: 'SOFTWARE',
    title: 'Software Development',
    body: 'Custom applications for businesses of any size, across healthcare, finance, retail, and beyond — built around your workflow instead of forcing you into someone else\'s.',
  },
  {
    tag: 'MOBILE',
    title: 'Mobile App Development',
    body: 'iOS and Android apps designed around what your business actually needs them to do, from first wireframe to app store release.',
  },
  {
    tag: 'COMMERCE',
    title: 'E-commerce Solutions',
    body: 'Online stores and mobile commerce experiences built to handle real transaction volume, tailored to how your customers actually shop.',
  },
  {
    tag: 'WEB3',
    title: 'Blockchain Development',
    body: 'Smart contracts, decentralized applications, and NFTs built by developers who understand both the technology and the business case for using it.',
  },
  {
    tag: 'CONTENT',
    title: 'Writing Services',
    body: 'Content creation, copywriting, and blog writing from a team that researches your market first — so the words sound like they know your customer.',
  },
  {
    tag: 'MEDIA',
    title: 'Audio Visual Production',
    body: 'Video, animation, and audio production that gives your brand a professional presence wherever your audience is watching.',
  },
  {
    tag: 'STRATEGY',
    title: 'Digital Consultancy & Design',
    body: 'From understanding the digital landscape to logos, brochures, and flyers — strategy and design work that gives you a plan and the assets to execute it.',
  },
];

const Services = () => {
  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">Services</span>
          <h1>Nine disciplines. One studio to run point on all of them.</h1>
          <p className="imbanner-crumbs"><Link to="/">Home</Link> / Services</p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container">
          <div className="img-section-head">
            <span className="img-eyebrow">What we do</span>
            <h2>Everything it takes to grow your online presence</h2>
            <p>
              iMagic Studio is a full-service digital marketing and software development
              studio based in Nigeria. Pick one service or combine several — the same team
              stays accountable for all of it.
            </p>
          </div>

          <div className="imservice-grid">
            {SERVICES.map((s) => (
              <div className="imservice-card" key={s.title}>
                <span className="imservice-tag">{s.tag}</span>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <p style={{ color: 'var(--muted-on-paper)', marginBottom: 24 }}>
              Not sure which of these your project needs? Tell us what you're trying to
              achieve and we'll recommend a scope.
            </p>
            <Link to="/quote" className="img-btn img-btn--ghost-on-paper">Request a quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
