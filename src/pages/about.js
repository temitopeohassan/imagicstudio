import '../assets/css/theme.css';
import { Link } from 'react-router-dom';

const VALUES = [
  {
    tag: 'ONE TEAM',
    title: 'End-to-end, not handed off',
    body: 'The people who design your site are the same team who can market it and maintain it. Nothing gets lost in a handoff between vendors.',
  },
  {
    tag: 'LAGOS-BASED',
    title: 'Built for this market',
    body: 'We work with businesses across Nigeria daily — we know the payment providers, the connectivity constraints, and the customers you\'re actually building for.',
  },
  {
    tag: 'FORWARD-LOOKING',
    title: 'From websites to Web3',
    body: 'Same studio that builds your storefront can build the blockchain product next to it, when you\'re ready for it.',
  },
];

const About = () => {
  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">About iMagic Studio</span>
          <h1>Two decades of building for Nigerian businesses</h1>
          <p className="imbanner-crumbs"><Link to="/">Home</Link> / About</p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container imabout-grid">
          <div className="imabout-copy">
            <span className="img-eyebrow">Our story</span>
            <h2>Founded in 2004. Still solving the same problem.</h2>
            <p>
              iMagic Studio is a digital marketing and software development studio based in
              Lagos, Nigeria. We started in 2004 helping local businesses get online — and
              over the two decades since, that's grown into a full studio spanning web and
              mobile development, digital marketing, e-commerce, and blockchain.
            </p>
            <p>
              What hasn't changed is the approach: understand what a business actually needs
              before recommending anything, and stay close enough to the work that
              "launched" doesn't mean "done."
            </p>
            <p>
              Whether you need to build an online presence from scratch, modernize an
              existing one, or ship custom software your competitors don't have access to,
              you're working with one accountable team from the first conversation to
              post-launch support.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link to="/services" className="img-btn img-btn--ghost-on-paper">See our services</Link>
            </div>
          </div>

          <div className="imstat-panel">
            <div className="imstat-row">
              <b>2004</b>
              <span>Year founded, in Lagos</span>
            </div>
            <div className="imstat-row">
              <b>20+</b>
              <span>Years working with Nigerian businesses</span>
            </div>
            <div className="imstat-row">
              <b>9</b>
              <span>Disciplines: marketing, web, software, mobile, e-commerce, blockchain & more</span>
            </div>
            <div className="imstat-row">
              <b>4</b>
              <span>Steps in every engagement: discovery, design, develop, deploy</span>
            </div>
          </div>
        </div>
      </section>

      <section className="img-section img-section--paper">
        <div className="img-container">
          <div className="img-section-head">
            <span className="img-eyebrow">Why iMagic Studio</span>
            <h2>What working with one studio actually gets you</h2>
          </div>
          <div className="imvalues">
            {VALUES.map((v) => (
              <div className="imvalue" key={v.tag}>
                <span className="imservice-tag">{v.tag}</span>
                <h4>{v.title}</h4>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
