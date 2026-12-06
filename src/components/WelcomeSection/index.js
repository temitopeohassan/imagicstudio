import '../../assets/css/theme.css';

const PILLARS = [
  {
    n: 'WEB',
    title: 'Website Design & Development',
    body: 'Custom-built, responsive sites designed around how your customers actually browse and buy — not a template with your logo dropped in.',
  },
  {
    n: 'GROWTH',
    title: 'Digital Marketing',
    body: 'SEO, social, paid search, and email working from one strategy, so traffic converts instead of just showing up in an analytics dashboard.',
  },
  {
    n: 'CONTENT',
    title: 'Writing Services',
    body: 'Copy, content, and blog writing from people who understand your market — built to move a reader from curious to convinced.',
  },
  {
    n: 'STRATEGY',
    title: 'Digital Consultancy',
    body: 'Not sure where to start? We map the digital landscape for your business and hand you a plan you can actually execute.',
  },
];

function WelcomeSection() {
  return (
    <section className="img-root img-section img-section--white">
      <div className="img-container">
        <div className="img-section-head">
          <span className="img-eyebrow">Welcome to iMagic Studio</span>
          <h2>A full-service team, not a list of freelancers</h2>
          <p>
            We're a digital marketing and software development studio based in Lagos,
            helping businesses grow their online presence and ship real products —
            without managing four separate vendors to do it.
          </p>
        </div>

        <div className="impillars">
          {PILLARS.map((p) => (
            <div className="impillar" key={p.n}>
              <span className="impillar-num">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WelcomeSection;
