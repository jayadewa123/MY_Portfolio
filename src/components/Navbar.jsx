import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data';

const SECTIONS = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollPosition = window.scrollY + 200;

      for (const section of SECTIONS) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection((prev) => {
              if (prev !== section) {
                const newPath = section === 'home' ? '/' : `/${section}`;
                if (window.location.pathname !== newPath) {
                  window.history.replaceState(null, '', newPath);
                }
              }
              return section;
            });
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const newPath = sectionId === 'home' ? '/' : `/${sectionId}`;
      window.history.pushState(null, '', newPath);
      setActiveSection(sectionId);
    }
  };

  const initials = portfolioData.personalInfo.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <header className="floating-nav-wrap">
      <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
        {/* Left: Monogram Badge + Name */}
        <a
          href="#home"
          className="landing-logo"
          onClick={(e) => handleLinkClick(e, 'home')}
        >
          <span className="nav-brand-badge">{initials}</span>
          <span className="nav-brand-name">{portfolioData.personalInfo.name}</span>
        </a>

        {/* Center: Navigation Links */}
        <ul className="landing-nav-links">
          {SECTIONS.map((sec) => (
            <li key={sec}>
              <a
                href={`#${sec}`}
                onClick={(e) => handleLinkClick(e, sec)}
                className={activeSection === sec ? 'active-link' : ''}
                style={{ textDecoration: 'none', textTransform: 'capitalize' }}
              >
                {sec}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Let's Talk CTA */}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, 'contact')}
          className="nav-cta-btn nav-cta-desktop"
        >
          <span>Let&apos;s Talk</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <div className={`nav-mobile-menu ${menuOpen ? 'open' : ''}`}>
        {SECTIONS.map((sec) => (
          <a
            key={sec}
            href={`#${sec}`}
            onClick={(e) => handleLinkClick(e, sec)}
            className={`nav-mobile-link ${activeSection === sec ? 'active' : ''}`}
          >
            {sec}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, 'contact')}
          className="nav-cta-btn"
          style={{ marginTop: '6px', width: '100%' }}
        >
          <span>Let&apos;s Talk</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
    </header>
  );
};

export default Navbar;
