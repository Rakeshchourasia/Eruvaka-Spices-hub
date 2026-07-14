import React from 'react';
import bottomSpoons from '../../assets/bottom-spoons.png';
import mainSpicesLarge from '../../assets/main-spices-large.jpg';
import oxCart from '../../assets/ox-cart.png';
import plateSpices from '../../assets/plate-spices.png';
import platterAromaticSpices from '../../assets/platter-aromatic-spices.png';
import smallSpice1 from '../../assets/small-spice-1.jpg';

// Data array for the "What We Provide?" cards to keep the component clean (DRY)
const provideFeatures = [
  {
    id: 1,
    title: 'BEST PRICES & OFFERS',
    description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    active: true, // Used to style the first card differently
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2C7A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'WIDE ASSORTMENT',
    description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    active: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2C7A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.4 14.4l-4.8-4.8M19.2 9.6l-4.8 4.8M9.6 19.2l-4.8-4.8M4.8 9.6l4.8 4.8M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'FREE DELIVERY',
    description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    active: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2C7A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'EASY RETURNS',
    description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    active: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2C7A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
        <path d="M3 3v5h5"></path>
      </svg>
    ),
  },
  {
    id: 5,
    title: '100% SATISFACTION',
    description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    active: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2C7A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="7.5 4.21 12 6.81 16.5 4.21"></polyline>
        <polyline points="7.5 19.79 7.5 14.6 3 12"></polyline>
        <polyline points="21 12 16.5 14.6 16.5 19.79"></polyline>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
    ),
  },
  {
    id: 6,
    title: 'GREAT DAILY DEAL',
    description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    active: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2C7A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
        <path d="M9 16l2 2 4-4"></path>
      </svg>
    ),
  },
];

const AboutUsSection = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', color: '#1f2937' }}>
      {/* =========================================
          ABOUT US SECTION (Existing Content)
      ========================================= */}
      <section className="w-100 bg-white pb-5">
        
        {/* Top Banner Section */}
        <div className="about-banner mw-7xl px-4 position-relative" style={{ height: '200px' }}>
          
          {/* Faded Background Illustration */}
          <div
            className="position-absolute inset-0 pointer-events-none w-100 h-100"
            style={{ 
              backgroundImage: `url(${bottomSpoons})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.15,
            }}
          ></div>

          {/* Banner Text & Breadcrumbs */}
          <div className="position-relative z-1 d-flex flex-column justify-content-center h-100">
            <h1 className="fw-bolder text-uppercase m-0" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', letterSpacing: '-0.02em' }}>
              <span style={{ color: '#2C7A3F' }}>About</span>{' '}
              <span style={{ color: '#C42026' }}>Us</span>
            </h1>
            <div className="mt-2 d-flex align-items-center fw-bold" style={{ fontSize: '14px' }}>
              <a href="/" style={{ color: '#C42026', textDecoration: 'none' }}>Home</a>
              <span className="mx-2 text-muted">›</span>
              <span className="text-muted">About Us</span>
            </div>
          </div>

          {/* Ox Cart Illustration */}
          <div className="position-absolute end-0 top-0 d-none d-md-flex align-items-center h-100 py-2 z-1">
            <img
              src={oxCart}
              alt="Ox Cart Illustration"
              className="h-100"
              style={{ objectFit: 'contain' }}
            />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="container-fluid mx-auto px-3 px-md-4 mt-4" style={{ maxWidth: '1280px' }}>
          <div className="row g-4 align-items-stretch">
            
            {/* Left Column: Main Image */}
            <div className="col-12 col-lg-6">
              <div className="w-100 p-2 rounded d-flex flex-column h-100" style={{ minHeight: '450px', border: '2px solid #2980b9' }}>
                <div className="position-relative w-100 h-100 rounded overflow-hidden">
                  <img
                    src={mainSpicesLarge}
                    alt="Assorted Spices on Dark Background"
                    className="position-absolute w-100 h-100"
                    style={{ top: 0, left: 0, objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Text & Gallery */}
            <div className="col-12 col-lg-6 d-flex flex-column justify-content-between pt-1">
              <div>
                <h2 className="fw-bolder text-uppercase mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.02em' }}>
                  <span style={{ color: '#2C7A3F' }}>Welcome To</span>{' '}
                  <span style={{ color: '#C42026' }}>Mr Ruchi</span>
                </h2>

                <p className="text-muted mb-4 text-justify" style={{ fontSize: '15px', lineHeight: '1.8' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                  veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
                  ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id
                  est laborum.
                </p>

                <p className="text-muted mb-4 text-justify" style={{ fontSize: '15px', lineHeight: '1.8' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                  quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.
                  rure dolor in reprehenderit in voluptate labore et dolore magna aliqua. Ut e id
                  est laborum.
                </p>
              </div>

              {/* Bottom Images Gallery */}
              <div className="row row-cols-3 g-3 mt-4">
                <div className="col">
                  <img src={smallSpice1} alt="Spice detail 1" className="w-100 shadow-sm rounded" style={{ aspectRatio: '1/1', objectFit: 'cover' }} />
                </div>
                <div className="col">
                  <img src={platterAromaticSpices} alt="Spice detail 2" className="w-100 shadow-sm rounded" style={{ aspectRatio: '1/1', objectFit: 'cover' }} />
                </div>
                <div className="col">
                  <img src={plateSpices} alt="Spice detail 3" className="w-100 shadow-sm rounded" style={{ aspectRatio: '1/1', objectFit: 'cover' }} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          NEW SECTION: WHAT WE PROVIDE?
      ========================================= */}
      <section 
        className="w-100 py-5" 
        style={{ 
          backgroundColor: '#e6f4ea', // Soft mint background referencing the image
          // backgroundImage: `url('path/to/faint-pattern.png')`, // Uncomment and add your asset if you want the faint veggie pattern
        }}
      >
        <div className="container-fluid mx-auto px-3 px-md-4" style={{ maxWidth: '1280px' }}>
          
          {/* Section Heading */}
          <h2 className="fw-bolder text-uppercase mb-5" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
            <span style={{ color: '#C42026' }}>What We</span>{' '}
            <span style={{ color: '#2C7A3F' }}>Provide?</span>
          </h2>

          {/* Grid Layout for Cards */}
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {provideFeatures.map((feature) => (
              <div className="col" key={feature.id}>
                
                {/* Individual Card */}
                <div 
                  className="card h-100 border-0 shadow-sm text-center d-flex flex-column align-items-center justify-content-center"
                  style={{
                    backgroundColor: feature.active ? '#fce4e4' : '#ffffff', // Pinkish background for active, white for others
                    borderRadius: '16px',
                    padding: '2.5rem 1.5rem',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  
                  {/* Icon Wrapper */}
                  <div 
                    className="mb-4 d-flex align-items-center justify-content-center"
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: feature.active ? '#d1efde' : '#fbe5e5', // Alternating pastel icon backgrounds
                      borderRadius: '50%',
                    }}
                  >
                    {feature.icon}
                  </div>

                  {/* Card Content */}
                  <h5 className="fw-bold mb-3 text-uppercase" style={{ color: '#2C7A3F', fontSize: '1.1rem' }}>
                    {feature.title}
                  </h5>
                  <p className="text-muted mb-0" style={{ fontSize: '13px', lineHeight: '1.6' }}>
                    {feature.description}
                  </p>
                  
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default AboutUsSection;