import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../assets/css/theme.css';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="img-root imh-header">
      <div className="imh-bar">
        <Link to="/" className="imh-logo" onClick={() => setOpen(false)}>
          <span className="imh-logo-mark" />
          iMagic<span> Studio</span>
        </Link>

        <nav className={`imh-nav${open ? ' open' : ''}`}>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
          <Link to="/blog" onClick={() => setOpen(false)}>Blog</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link to="/quote" onClick={() => setOpen(false)} className="img-btn img-btn--gold" style={{ marginLeft: 8 }}>
            Request a quote
          </Link>
        </nav>

        <button
          className="imh-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
};

export default Header;
