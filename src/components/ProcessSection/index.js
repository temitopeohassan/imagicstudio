import '../../assets/css/theme.css';

const STEPS = [
  {
    n: '01',
    title: 'Discovery',
    body: 'We start by defining the actual problem — not the one assumed at the start, but the one worth solving.',
  },
  {
    n: '02',
    title: 'Design',
    body: 'We map out the approach that fits your specific business, budget, and timeline, and get your sign-off before a line of code is written.',
  },
  {
    n: '03',
    title: 'Develop',
    body: 'The approved plan gets built and tested against real use cases, not just checked off a spec sheet.',
  },
  {
    n: '04',
    title: 'Deploy',
    body: 'We launch, monitor, and stay on for support — a deployed product is the start of the relationship, not the end of it.',
  },
];

function ProcessSection() {
  return (
    <section className="img-root img-section img-section--ink">
      <div className="img-container">
        <div className="img-section-head">
          <span className="img-eyebrow img-eyebrow--on-ink">Our process</span>
          <h2>Four stages. No surprises in between.</h2>
          <p>The same workflow whether we're shipping a landing page or a blockchain product.</p>
        </div>

        <div className="improcess">
          {STEPS.map((s) => (
            <div className="improcess-step" key={s.n}>
              <b>{s.n}</b>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
