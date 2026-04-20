import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Hash, Camera, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              BRAND <span className="text-gradient-gold">U RIGHT</span>
            </Link>
            <p className="footer-desc">
              Helping creators, freelancers & founders build an online income system using LinkedIn, digital marketing & community.
            </p>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-heading">Programs</h4>
            <div className="footer-links">
              <Link to="/programs/brand">LinkedIn Brand</Link>
              <Link to="/programs/job">Digital Marketing Job</Link>
              <Link to="/programs/freelance">Start Freelancing</Link>
              <Link to="/programs/founder">Founder Growth</Link>
            </div>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-heading">Company</h4>
            <div className="footer-links">
              <a href="/#about">About Us</a>
              <a href="/#system">The System</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© {new Date().getFullYear()} BRAND U RIGHT. All rights reserved.</p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn"><Globe size={20} /></a>
            <a href="#" aria-label="Twitter"><Hash size={20} /></a>
            <a href="#" aria-label="Instagram"><Camera size={20} /></a>
            <a href="#" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
