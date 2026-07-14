import React from 'react';
import { 
  HeartHandshake, 
  RotateCcw, 
  Leaf, 
  ShieldCheck, 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight,
  ArrowRight 
} from 'lucide-react';

// Replace with your actual paths
import sideImg from '../../assets/side-img.png';
import farmerImg from '../../assets/farmer-img.png'; 

const WhyChooseUs = () => {
  const features = [
    { id: 1, title: 'Trusted Partner',     desc: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', icon: HeartHandshake, bg: '#FFEBEE', color: '#C42026' },
    { id: 2, title: 'Return Policy',       desc: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', icon: RotateCcw,     bg: '#FFF8E1', color: '#FBC02D' },
    { id: 3, title: '100% Organic Fresh',  desc: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', icon: Leaf,          bg: '#E8F5E9', color: '#2D7A42' },
    { id: 4, title: 'Security Payments',   desc: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', icon: ShieldCheck,   bg: '#E3F2FD', color: '#1E88E5' },
  ];

  const testimonials = [
    { id: 1, name: 'Jay Tej',          role: 'CEO-UVXYZ Labs', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue turpis arcu sit aenean ac. Euismod', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
    { id: 2, name: 'Subhani Sayyad',   role: 'CEO-UVXYZ Labs', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue turpis arcu sit aenean ac. Euismod', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
    { id: 3, name: 'Mahesh Anaparthy', role: 'CEO-UVXYZ Labs', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue turpis arcu sit aenean ac. Euismod', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
  ];

  return (
    <>
      <style>{`
        .eruvaka-section { font-family: sans-serif; overflow-x: hidden; background: #F8F9FA; padding-bottom: 5rem; }
        
        /* --- Testimonial Section CSS --- */
        .testimonial-wrapper { position: relative; width: 100%; padding: 6rem 0; background: #F8F9FA; overflow: hidden; }
        
        /* Backgrounds */
        .green-panel { position: absolute; top: 0; left: 0; width: 32%; height: 100%; background: #2D7A42; z-index: 1; }
        .feedback-text { position: absolute; right: 1.5rem; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; z-index: 2; pointer-events: none; }
        .feedback-text span { font-size: clamp(4rem, 7vw, 7.5rem); font-weight: 900; color: rgba(255,255,255,0.06); letter-spacing: 0.2rem; text-transform: uppercase; writing-mode: vertical-rl; transform: rotate(180deg); }
        
        /* CRITICAL FIX: Farmer positioned relative to the FULL screen, hard left */
        .farmer-layer { 
          position: absolute; 
          left: 0; 
          bottom: 0; 
          height: 110%; /* Makes him pop out the top slightly */
          width: 32vw;  /* Matches the green panel width roughly */
          min-width: 350px;
          z-index: 5; 
          pointer-events: none; 
        }
        .farmer-layer img { 
          width: 100%; 
          height: 100%; 
          object-fit: contain; 
          object-position: left bottom; /* Forces the image pixels to touch the true bottom-left corner */
        }

        /* Main Layout */
        .testimonial-container { position: relative; max-width: 80rem; margin: 0 auto; padding: 0 1rem; z-index: 10; display: flex; flex-direction: column; }
        
        /* Content positioning */
        .content-layer { width: 100%; position: relative; z-index: 10; }
        .header-box { margin-left: 36%; margin-bottom: 2rem; max-width: 600px; }
        
        .cards-grid { width: 84%; margin-left: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        
        .controls-box { width: 84%; margin-left: auto; display: flex; gap: 0.75rem; margin-top: 2rem; justify-content: flex-start; padding-left: 0; }

        /* Card Styling */
        .test-card { background: #fff; border-radius: 12px; padding: 2rem 1.5rem; box-shadow: 0 10px 30px rgba(0,0,0,0.04); border: 1px solid #f1f5f9; position: relative; display: flex; flex-direction: column; height: 100%; }
        
        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .green-panel { width: 40%; }
          .header-box { margin-left: 42%; }
          .cards-grid { width: 88%; gap: 1rem; }
          .controls-box { width: 88%; }
          .farmer-layer { width: 40vw; }
        }
        
        @media (max-width: 850px) {
          .testimonial-wrapper { padding: 4rem 0; }
          .green-panel { width: 100%; height: 350px; }
          .feedback-text { display: none; }
          .farmer-layer { position: relative; width: 100%; height: 350px; left: 0; }
          .farmer-layer img { object-position: center bottom; }
          .header-box { margin-left: 0; margin-top: 2rem; text-align: center; max-width: 100%; }
          .cards-grid { width: 100%; grid-template-columns: 1fr; gap: 1.5rem; }
          .controls-box { width: 100%; justify-content: center; }
        }
      `}</style>

      <section className="eruvaka-section">
        
        {/* ================= PART 1: WHY CHOOSE US ================= */}
        <div style={{ position: 'relative', marginBottom: '6rem', paddingTop: '5rem' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'hidden', pointerEvents: 'none', display: 'flex', justifyContent: 'center', zIndex: 0 }}>
            <span style={{ fontSize: 'clamp(5rem, 10vw, 15rem)', fontWeight: 900, color: 'rgba(229,231,235,0.4)', letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap', marginTop: '-1rem' }}>
              WHY CHOOSE US
            </span>
          </div>

          <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 10 }}>
            <div className="row flex-md-row flex-column-reverse align-items-center gap-4 gap-md-0">
              
              <div className="col-12 col-md-7">
                <div className="row row-cols-1 row-cols-sm-2 g-4 mx-0">
                  {features.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <div key={item.id} className="col px-2">
                        <div style={{ display: 'flex', gap: '1rem', padding: '1.25rem', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                          <div style={{ background: item.bg, color: item.color, width: '48px', height: '48px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <IconComponent size={24} strokeWidth={2.2} />
                          </div>
                          <div>
                            <h4 style={{ fontWeight: 800, color: '#111', fontSize: '1rem', marginBottom: '6px' }}>{item.title}</h4>
                            <p style={{ fontSize: '0.75rem', color: '#6b7280', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="col-12 col-md-5 d-flex flex-column align-items-md-end text-md-right text-left mb-4 mb-md-0">
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.025em', color: '#111', marginBottom: '12px' }}>
                  WHY <span style={{ color: '#2D7A42' }}>ERUVAKA?</span>
                </h2>
                <p style={{ fontWeight: 800, color: '#1f2937', fontSize: '1.125rem', maxWidth: '18rem', lineHeight: 1.4, marginBottom: '2rem' }}>
                  We don't just Sell Product - We Promote a LifeStyle
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2rem', paddingTop: '1.5rem', borderTop: '2px solid rgba(229,231,235,0.8)', width: '100%', maxWidth: '350px' }}>
                  <div style={{ paddingRight: '2rem', borderRight: '2px solid #e5e7eb', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: 'clamp(2.5rem, 3vw, 3.75rem)', fontWeight: 900, color: '#C42026' }}>250+</span>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block' }}>Active Customers</span>
                  </div>
                  <div style={{ paddingLeft: '8px', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: 'clamp(2.5rem, 3vw, 3.75rem)', fontWeight: 900, color: '#C42026' }}>100+</span>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block' }}>Activate Products</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>


        {/* ================= PART 2: TESTIMONIALS (HARD LEFT CORNER FIX) ================= */}
        <div className="testimonial-wrapper">
          {/* Background Blocks */}
          <div className="green-panel">
            <div className="feedback-text">
              <span>FEEDBACK</span>
            </div>
          </div>

          {/* PULLED OUT: Absolute positioning relative to the full wrapper to hit true left edge */}
          <div className="farmer-layer">
            <img src={farmerImg} alt="Farmer" />
          </div>

          <div className="testimonial-container">
            {/* Content Layer overlapping the farmer */}
            <div className="content-layer">
              
              <div className="header-box">
                <h2 style={{ fontSize: 'clamp(1.875rem, 3.5vw, 2.5rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.025em', marginBottom: '12px', lineHeight: 1.1, color: '#111' }}>
                  WHAT OUR <span style={{ color: '#2D7A42' }}>CUSTOMER</span><br />
                  HAVE TO SAY...
                </h2>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500, lineHeight: 1.6, maxWidth: '30rem' }}>
                  Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue
                </p>
              </div>

              {/* The Cards Grid */}
              <div className="cards-grid">
                {testimonials.map((t) => (
                  <div key={t.id} className="test-card">
                    <Quote 
                      style={{ position: 'absolute', top: '15px', right: '15px', color: '#f8fafc', fill: '#f8fafc', width: '70px', height: '70px', zIndex: 0 }} 
                    />

                    <div style={{ position: 'relative', zIndex: 10, flexGrow: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '1.25rem' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} style={{ fill: '#FFB800', color: '#FFB800' }} />
                        ))}
                      </div>
                      <p style={{ fontSize: '0.8125rem', color: '#6b7280', lineHeight: 1.6, fontWeight: 500, marginBottom: '2rem' }}>
                        {t.text}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 10, borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                      <div style={{ background: '#dcfce7', padding: '4px', borderRadius: '50%', display: 'flex' }}>
                        <img src={t.avatar} alt={t.name} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', filter: 'grayscale(100%)' }} />
                      </div>
                      <div>
                        <h5 style={{ fontWeight: 800, color: '#111', fontSize: '0.875rem', margin: 0, lineHeight: 1.2 }}>{t.name}</h5>
                        <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#9ca3af', display: 'block', marginTop: '2px' }}>{t.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Controls */}
              <div className="controls-box">
                <button style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: '#fff', border: '1.5px solid #2D7A42', color: '#2D7A42', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                  <ChevronLeft size={18} strokeWidth={2.5} />
                </button>
                <button style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: '#2D7A42', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(45,122,66,0.3)', transition: 'all 0.2s' }}>
                  <ChevronRight size={18} strokeWidth={2.5} />
                </button>
              </div>

            </div>
          </div>
        </div>


        {/* ================= PART 3: EMPOWERED WOMEN BANNER ================= */}
        <div style={{ position: 'relative', width: '100%', background: '#2D7A42', marginTop: '5rem', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
            <div className="row align-items-center" style={{ position: 'relative', paddingTop: '3rem' }}>
              
              <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', transform: 'translateY(-50%)', pointerEvents: 'none', overflow: 'hidden', display: 'flex', justifyContent: 'center', zIndex: 0, opacity: 0.06, userSelect: 'none' }}>
                <span style={{ fontSize: 'clamp(4rem, 10vw, 10rem)', fontWeight: 900, color: '#fff', letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap' }}>
                  EMPOWERED WOMEN, FLAVORS
                </span>
              </div>

              <div className="col-12 col-md-7 text-left pb-5" style={{ position: 'relative', zIndex: 10 }}>
                <h2 style={{ fontSize: 'clamp(1.875rem, 4vw, 3rem)', fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '-0.025em', marginBottom: '1rem', lineHeight: 1.15 }}>
                  EMPOWERED WOMEN,<br />AUTHENTIC FLAVORS.
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.625, maxWidth: '36rem', marginBottom: '2rem' }}>
                  At Eruvaka, every spice, pickle, and sweet is more than just food — it's a story of tradition carried forward by women with strength and passion.
                </p>
                <button style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '14px 32px', background: '#fff', color: '#2D7A42', fontWeight: 800, fontSize: '0.875rem', borderRadius: '9999px', border: 'none', cursor: 'pointer' }}>
                  <ArrowRight size={18} strokeWidth={2.5} style={{ color: '#2D7A42' }} />
                  <span>Shop Now</span>
                </button>
              </div>

              <div className="col-12 col-md-5 d-flex justify-content-center justify-content-md-end align-self-end" style={{ position: 'relative', zIndex: 10 }}>
                <img 
                  src={sideImg}
                  alt="Eruvaka Empowered Women" 
                  style={{ width: '100%', maxWidth: '400px', objectFit: 'contain', display: 'block', marginBottom: '-1px' }}
                />
              </div>

            </div>
          </div>
        </div>

      </section>
    </>
  );
};

export default WhyChooseUs;