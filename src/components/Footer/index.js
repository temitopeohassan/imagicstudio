import '../../assets/css/theme.css';
import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedin, FaFacebookF, FaTwitter, FaMapMarker, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="img-root imf-footer">
      <div className="img-container">
        <div className="imf-grid">
          <div>
            <div className="imf-logo"><span>iMagic</span> Studio</div>
            <p>
              Digital marketing, software, and blockchain development, built by one team in
              Lagos since 2004. We take products from idea to production — and keep them growing
              after launch.
            </p>
          </div>

          <div>
            <h6>Quick Links</h6>
            <ul className="imf-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h6>Contact</h6>
            <ul className="imf-contact-list">
              <li><FaMapMarker /> Suite D222 Ikota Shopping Complex, Ajah, Ibeju-Lekki, Lagos</li>
              <li><FaEnvelope /> hello@imagicstudio.co</li>
              <li><FaPhone /> (+234) 09112972377</li>
            </ul>
            <div className="imf-social">
              <Link to="/instagram" target="_blank" rel="noreferrer" title="Instagram"><FaInstagram /></Link>
              <Link to="/facebook" target="_blank" rel="noreferrer" title="Facebook"><FaFacebookF /></Link>
              <Link to="/twitter" target="_blank" rel="noreferrer" title="Twitter"><FaTwitter /></Link>
              <Link to="/linkedin" target="_blank" rel="noreferrer" title="LinkedIn"><FaLinkedin /></Link>
            </div>
          </div>
        </div>

        <div className="imf-bottom">
          <p>Copyright © 2004 - {new Date().getFullYear()} iMagic Studio. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
