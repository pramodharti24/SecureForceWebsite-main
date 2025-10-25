// src/components/common/Footer/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'API Documentation', href: '/docs' },
      { name: 'Integration', href: '/integration' },
      { name: 'Mobile App', href: '/mobile' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact', href: '/contact' }
    ],
    resources: [
      { name: 'Help Center', href: '/help' },
      { name: 'Community', href: '/community' },
      { name: 'Tutorials', href: '/tutorials' },
      { name: 'Webinars', href: '/webinars' },
      { name: 'Status', href: '/status' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Security', href: '/security' },
      { name: 'Compliance', href: '/compliance' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', href: 'https://twitter.com/easypagar' },
    { name: 'LinkedIn', icon: '💼', href: 'https://linkedin.com/company/easypagar' },
    { name: 'Facebook', icon: '📘', href: 'https://facebook.com/easypagar' },
    { name: 'Instagram', icon: '📷', href: 'https://instagram.com/easypagar' },
    { name: 'YouTube', icon: '📺', href: 'https://youtube.com/easypagar' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          {/* Main Footer */}
          <div className="footer-main">
            {/* Brand Section */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <span className="logo-icon">💰</span>
                <span className="logo-text">EasyPagar</span>
              </Link>
              <p className="footer-description">
                Making payments simple, secure, and accessible for everyone. 
                Join thousands of businesses that trust EasyPagar for their 
                payment processing needs.
              </p>
              <div className="social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="social-link"
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-icon">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            <div className="footer-links">
              <div className="link-group">
                <h3 className="link-title">Product</h3>
                <ul className="link-list">
                  {footerLinks.product.map((link) => (
                    <li key={link.name}>
                      <Link to={link.href} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="link-group">
                <h3 className="link-title">Company</h3>
                <ul className="link-list">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <Link to={link.href} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="link-group">
                <h3 className="link-title">Resources</h3>
                <ul className="link-list">
                  {footerLinks.resources.map((link) => (
                    <li key={link.name}>
                      <Link to={link.href} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="link-group">
                <h3 className="link-title">Legal</h3>
                <ul className="link-list">
                  {footerLinks.legal.map((link) => (
                    <li key={link.name}>
                      <Link to={link.href} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="footer-newsletter">
            <div className="newsletter-content">
              <h3>Stay Updated</h3>
              <p>Get the latest news and updates about EasyPagar features and improvements.</p>
            </div>
            <div className="newsletter-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                />
                <button className="newsletter-btn">
                  Subscribe
                  <span className="btn-arrow">→</span>
                </button>
              </div>
              <p className="newsletter-privacy">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="copyright">
                © {currentYear} EasyPagar. All rights reserved.
              </p>
              <div className="footer-badges">
                <div className="security-badge">
                  <span className="badge-icon">🔒</span>
                  <span>SSL Secured</span>
                </div>
                <div className="security-badge">
                  <span className="badge-icon">🛡️</span>
                  <span>PCI Compliant</span>
                </div>
                <div className="security-badge">
                  <span className="badge-icon">✅</span>
                  <span>ISO 27001</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;