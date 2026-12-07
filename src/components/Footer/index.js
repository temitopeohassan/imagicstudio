import '../../assets/css/theme.css';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { FaInstagram, FaLinkedin, FaFacebookF, FaMapMarker, FaPhone, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="img-root imf-footer">
      <div className="img-container">
        <div className="imf-grid">
          <div>
            <div className="imf-logo"><img src={logo} alt="iMagic Studios" /></div>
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
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h6>Contact</h6>
            <ul className="imf-contact-list">
              <li><FaMapMarker /> Suite D222 Ikota Shopping Complex, Ajah, Ibeju-Lekki, Lagos</li>
              <li><FaEnvelope /> hello@imagicstudio.co</li>
              <li><FaPhone /> (+234) 09129830115</li>
            </ul>
            <div className="imf-social">
              <a href="https://instagram.com/imagicstudioco" target="_blank" rel="noreferrer" title="Instagram"><FaInstagram /></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook"><FaFacebookF /></a>
              <a href="https://x.com/imagicstudioco" target="_blank" rel="noreferrer" title="X (Twitter)"><FaXTwitter /></a>
              <a href="http://linkedin.com/company/imagicstudiocong" target="_blank" rel="noreferrer" title="LinkedIn"><FaLinkedin /></a>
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
