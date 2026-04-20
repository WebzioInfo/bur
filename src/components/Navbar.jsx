import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path, targetHash = '') => {
    if (targetHash) {
      return pathname === path && hash === targetHash;
    }
    return pathname === path && (!hash || hash === '');
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="brand-logo" style={{ fontSize: '1.5rem', fontWeight: 800, textDecoration: 'none', fontFamily: 'Inter, sans-serif' }}>
          <span style={{ color: 'white' }}>Brand</span>
          <span style={{ color: 'var(--accent-gold)' }}>uright</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <Link to="/" className={`nav-link ${isActive('/', '') ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
          <Link to="/programs" className={`nav-link ${isActive('/programs') ? 'active' : ''}`}>Programs</Link>
          <Link to="/system" className={`nav-link ${isActive('/system') ? 'active' : ''}`}>System</Link>
          <Link to="/#results" className="nav-link">Results</Link>
          
          <Button variant="primary" style={{ padding: '0.6rem 1.5rem', fontSize: '1rem', marginLeft: '1rem' }} onClick={() => window.location.href = '/#book'}>
            Book Call
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <div className="mobile-toggle relative z-[101]">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/', '') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/programs" className={`nav-link ${isActive('/programs') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>Programs</Link>
          <Link to="/system" className={`nav-link ${isActive('/system') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>System</Link>
          <Link to="/#results" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Results</Link>
          
          <Button variant="primary" style={{ padding: '1rem 2.5rem', fontSize: '1.25rem', marginTop: '2rem' }} onClick={() => { setIsMobileMenuOpen(false); window.location.href = '/#book'; }}>
            Book Call
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
