import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Truck, 
  CircleDollarSign, 
  ShieldCheck, 
  Heart 
} from 'lucide-react';

import footerBg from '../../assets/footer.png'; 
import logo from '../../assets/edulogo.png'; 

const Footer = () => {
  const infoCards = [
    { title: 'Free Shipping',           desc: 'For Order From Rs.499',       icon: Truck },
    { title: 'Satisfied Or Refunded',   desc: 'Guaranteed Product Warranty', icon: CircleDollarSign },
    { title: '100% Safety & Secure',    desc: 'Call us Anytime & Anywhere',  icon: ShieldCheck },
  ];

  return (
    <footer className="position-relative w-100 user-select-none pt-5" style={{ background: '#F8F9FA', fontFamily: 'sans-serif' }}>
      
      {/* ==================== PART 1: INFO BAR ==================== */}
      <div className="mw-7xl mx-auto px-3 px-sm-4 px-lg-5 position-relative z-20">
        <div className="footer-info-bar">
          
          {/* Box 1: Green Tab */}
          <div className="footer-green-tab">
            <div className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" 
                 style={{ width: '3rem', height: '3rem', background: '#fff', color: '#2D7A42', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.06)' }}>
              <Phone size={22} strokeWidth={2.5} style={{ fill: '#2D7A42' }} />
            </div>
            <div>
              <span className="text-xxs fw-black text-uppercase tracking-wider d-block" style={{ color: '#bbf7d0' }}>
                Get in Touch
              </span>
              <a href="tel:+919000192200" className="fw-black text-white text-decoration-none d-block" 
                 style={{ fontSize: '1.25rem', letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
                +91 90001 92200
              </a>
            </div>
          </div>

          {/* Info Cards */}
          {infoCards.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="footer-info-item">
                <div className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                     style={{ width: '2.5rem', height: '2.5rem', background: '#2D7A42', color: '#fff', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <IconComponent size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <h5 className="fw-black text-dark tracking-tight mb-0" style={{ fontSize: '0.875rem' }}>
                    {item.title}
                  </h5>
                  <p className="text-xs fw-bold text-muted mt-1 mb-0">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </div>


      {/* ==================== PART 2: MAIN BACKGROUND ==================== */}
      <div 
        className="position-relative w-100"
        style={{ 
          backgroundImage: `url(${footerBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'top',
          backgroundRepeat: 'no-repeat',
          paddingTop: '5rem',
          paddingBottom: '14rem',
          marginTop: '-2rem',
        }}
      >
        <div className="mw-7xl mx-auto px-3 px-sm-4 px-lg-5 position-relative z-10">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-5 g-lg-4 pt-2">
            
            {/* Col 1: Logo & Bio */}
            <div className="col">
              <div className="d-flex flex-column align-items-start" style={{ maxWidth: '24rem' }}>
                <img 
                  src={logo} 
                  alt="Eruvaka Logo" 
                  className="mb-3 object-contain" 
                  style={{ height: '4rem' }}
                  onError={e => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.insertAdjacentHTML('afterend', '<span style="font-size:1.5rem;font-weight:900;color:#2D7A42;letter-spacing:-0.025em">Eruvaka</span>');
                  }}
                />
                <p className="text-dark fw-bold leading-relaxed pe-3" style={{ fontSize: '0.875rem' }}>
                  Lorem ipsum dolor sit amet consectetur. In nulla porttitor nunc vitae. Non consectetur ornare fac
                </p>
              </div>
            </div>

            {/* Col 2: Navigation */}
            <div className="col">
              <div className="d-flex flex-column align-items-start">
                <h4 className="fw-black text-uppercase tracking-wider mb-4" style={{ color: '#C42026', fontSize: '1rem' }}>
                  Navigation
                </h4>
                <ul className="list-unstyled d-flex flex-column gap-3 fw-extrabold text-dark mb-0" style={{ fontSize: '0.875rem' }}>
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'About', to: '/about' },
                    { label: 'Products', to: '/products' },
                    { label: 'Contact Us', to: '/contact' },
                  ].map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-dark text-decoration-none fw-extrabold"
                         style={{ transition: 'color 0.2s' }}
                         onMouseEnter={e => e.currentTarget.style.color = '#2D7A42'}
                         onMouseLeave={e => e.currentTarget.style.color = '#374151'}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 3: Social Media */}
            <div className="col">
              <div className="d-flex flex-column align-items-start">
                <h4 className="fw-black text-uppercase tracking-wider mb-4" style={{ color: '#C42026', fontSize: '1rem' }}>
                  Social Media
                </h4>
                <ul className="list-unstyled d-flex flex-column gap-3 fw-extrabold text-dark mb-0" style={{ fontSize: '0.875rem' }}>
                  {['Instagram', 'Twitter', 'Facebook'].map((platform) => (
                    <li key={platform}>
                      <a href={`#${platform.toLowerCase()}`} className="text-dark text-decoration-none fw-extrabold"
                         style={{ transition: 'color 0.2s' }}
                         onMouseEnter={e => e.currentTarget.style.color = '#2D7A42'}
                         onMouseLeave={e => e.currentTarget.style.color = '#374151'}>
                        {platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 4: Subscribe */}
            <div className="col">
              <div className="d-flex flex-column align-items-start">
                <h4 className="fw-black text-uppercase tracking-wider mb-4" style={{ color: '#C42026', fontSize: '1rem' }}>
                  Subscribe
                </h4>
                <p className="text-dark fw-bold leading-relaxed mb-3" style={{ fontSize: '0.875rem' }}>
                  Get Updates about regular offers, new Products and more on WhatsApp.
                </p>
                
                <form onSubmit={e => e.preventDefault()} className="subscribe-form">
                  <input type="text" placeholder="Enter your Mobile Number" />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>


      {/* ==================== PART 3: BOTTOM BAR ==================== */}
      <div className="bg-white py-4 px-3 px-sm-4 px-lg-5 border-top position-relative z-20">
        <div className="mw-7xl mx-auto d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 text-muted fw-bold" style={{ fontSize: '0.75rem' }}>
          
          {/* Left */}
          <div>@2025 Eruvaka All rights reserved.</div>

          {/* Center: Payment badges */}
          <div className="d-flex align-items-center gap-2 user-select-none">
            <span className="px-2 py-1 fw-black text-white rounded" style={{ background: '#1A1F71', fontSize: '10px', fontStyle: 'italic', letterSpacing: '-0.05em' }}>VISA</span>
            
            <span className="px-2 py-1 rounded d-flex align-items-center justify-content-center gap-1" style={{ background: '#252525' }}>
              <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', background: '#EB001B' }}></span>
              <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', background: '#FF5F00', marginLeft: '-6px', opacity: 0.9 }}></span>
            </span>

            <span className="px-2 py-1 fw-black text-white rounded" style={{ background: '#003087', fontSize: '10px', fontStyle: 'italic', letterSpacing: '-0.025em' }}>PayPal</span>
            <span className="px-2 py-1 fw-black text-white rounded" style={{ background: '#A5CD39', fontSize: '10px', letterSpacing: '-0.025em' }}>PayU</span>
          </div>

          {/* Right */}
          <div className="d-flex align-items-center gap-4">
            <a href="#terms" className="text-muted text-decoration-none fw-bold"
               style={{ transition: 'color 0.2s' }}
               onMouseEnter={e => e.currentTarget.style.color = '#2D7A42'}
               onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}>Terms &amp; Conditions</a>
            <a href="#privacy" className="text-muted text-decoration-none fw-bold"
               style={{ transition: 'color 0.2s' }}
               onMouseEnter={e => e.currentTarget.style.color = '#2D7A42'}
               onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}>Privacy Policy</a>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;