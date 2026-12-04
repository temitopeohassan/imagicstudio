import { Link } from 'react-router-dom';
import '../../assets/css/theme.css';

function CallToAction() {
  return (
    <section className="img-root imcta">
      <div className="img-container imcta-inner">
        <span className="img-eyebrow img-eyebrow--on-ink">Ready when you are</span>
        <h2>Tell us what you're building. We'll tell you exactly how we'd build it.</h2>
        <p>
          No sales runaround — send us your goals, your budget range, and your timeline,
          and you'll hear back from a person who can actually scope the work.
        </p>
        <div className="imcta-actions">
          <Link to="/quote" className="img-btn img-btn--brand">Request a quote</Link>
          <Link to="/contact" className="img-btn img-btn--ghost-on-ink">Talk to us first</Link>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
