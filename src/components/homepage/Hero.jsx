import React from 'react';
import { Leaf, ArrowRight } from 'lucide-react';
import chiliImg from '../../assets/chili.png';

const Hero = () => {
  return (
    <section className="hero-section">
      
      {/* Massive Background Watermark Text */}
      <div className="hero-watermark">
        <h1>CHILLI POWDER</h1>
      </div>

      {/* Main Content Container */}
      <div className="mw-7xl mx-auto px-3 px-sm-4 px-lg-5 w-100 d-flex flex-column flex-md-row align-items-center justify-content-between gap-4 py-5 py-md-0 position-relative z-10">
        
        {/* Left Column: Text & Call to Action */}
        <div className="d-flex flex-column align-items-start text-white" style={{ width: '100%', maxWidth: '50%' }}>
          
          {/* Top Badge */}
          <div className="hero-badge">
            <Leaf size={14} style={{ fill: '#fff', color: '#fff' }} />
            <span className="text-xxs fw-semibold tracking-wider text-uppercase">
              100% Pure &amp; Authentic Traditional Foods
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="hero-heading">Chilli Powder</h2>

          {/* Description */}
          <p className="text-white mb-4 fw-medium leading-relaxed" style={{ opacity: 0.9, fontSize: '0.875rem', maxWidth: '32rem' }}>
            Experience Authentic Indian Flavors With Eruvaka's Traditional Food Products. Made
            With Love Using Time-Honored Methods And The Finest Natural Ingredients,
            Bringing The Taste Of Home To Your Kitchen Wherever You Are.
          </p>

          {/* Shop Now Button */}
          <button className="hero-shop-btn">
            <ArrowRight size={18} style={{ color: '#fff' }} strokeWidth={1.5} />
            Shop Now
          </button>
        </div>

        {/* Right Column: Image */}
        <div className="d-flex justify-content-center justify-content-md-end position-relative" 
             style={{ width: '100%', maxWidth: '50%', paddingRight: '0' }}>
          <img 
            src={chiliImg} 
            alt="Premium Authentic Chilli Powder" 
            className="drop-shadow-2xl"
            style={{ 
              width: '100%', 
              maxWidth: '300px', 
              objectFit: 'contain', 
              position: 'relative', 
              zIndex: 20,
              transition: 'transform 0.7s ease-out'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
          <style>{`@media(min-width:768px){.hero-img{max-width:450px!important;}}@media(min-width:1024px){.hero-img{max-width:550px!important;}}`}</style>
        </div>
      </div>

      {/* Right Edge Pagination Dots */}
      <div className="hero-pagination d-none d-sm-flex">
        {/* Active Dot */}
        <div className="d-flex align-items-center justify-content-center" 
             style={{ width: '1rem', height: '1rem', borderRadius: '50%', border: '1.5px solid #fff', cursor: 'pointer' }}>
          <div style={{ width: '6px', height: '6px', background: '#fff', borderRadius: '50%' }}></div>
        </div>
        {/* Inactive Dots */}
        <div className="d-flex align-items-center justify-content-center" 
             style={{ width: '1rem', height: '1rem', cursor: 'pointer', opacity: 0.5 }}>
          <div style={{ width: '6px', height: '6px', background: '#fff', borderRadius: '50%' }}></div>
        </div>
        <div className="d-flex align-items-center justify-content-center" 
             style={{ width: '1rem', height: '1rem', cursor: 'pointer', opacity: 0.5 }}>
          <div style={{ width: '6px', height: '6px', background: '#fff', borderRadius: '50%' }}></div>
        </div>
      </div>

    </section>
  );
};

export default Hero;