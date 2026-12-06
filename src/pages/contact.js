import '../assets/css/theme.css';
import { Link } from 'react-router-dom';
import { FaMapMarker, FaPhone, FaClock, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">Contact</span>
          <h1>Let's talk about what you're building</h1>
          <p className="imbanner-crumbs"><Link to="/">Home</Link> / Contact</p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container">
          <div className="img-section-head">
            <span className="img-eyebrow">Get in touch</span>
            <h2>Reach us directly, or request a formal quote</h2>
            <p>
              For a scoped proposal with pricing and timeline, use our{' '}
              <Link to="/quote" style={{ color: 'var(--magenta-dim)', fontWeight: 600 }}>quote request form</Link>.
              For everything else, reach us here.
            </p>
          </div>

          <div className="imcontact-grid">
            <div className="imcontact-card">
              <FaMapMarker />
              <h4>Visit us</h4>
              <p>Suite D222 Ikota Shopping Complex, Ajah, Ibeju-Lekki, Lagos</p>
            </div>
            <div className="imcontact-card">
              <FaClock />
              <h4>Working hours</h4>
              <p>Mon – Fri: 9:00 AM – 9:00 PM</p>
              <p>Sat: 9:00 AM – 2:00 PM</p>
            </div>
            <div className="imcontact-card">
              <FaPhone />
              <h4>Call us</h4>
              <p>(+234) 09129830115</p>
            </div>
            <div className="imcontact-card">
              <FaEnvelope />
              <h4>Email us</h4>
              <p>hello@imagicstudio.co</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
