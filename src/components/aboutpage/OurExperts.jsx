import React from 'react';
import pouringSyrup from '../../assets/pouring-syrup.png';
import spicesFire from '../../assets/spices-fire.png';

// --- Data Arrays for Scalability ---

const infoBlocks = [
  { id: 1, title: 'WHO WE ARE', text: 'Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in est in egestas. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in.' },
  { id: 2, title: 'OUR HISTORY', text: 'Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in est in egestas. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in.' },
  { id: 3, title: 'OUR MISSION', text: 'Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in est in egestas. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in.' },
];

const teamMembers = [
  {
    id: 1,
    name: 'RAMBABU MATHI',
    role: 'CEO & Co-Founder',
    // Premium placeholder image for Expert 1
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop', 
  },
  {
    id: 2,
    name: 'RAMBABU GARU',
    role: 'CEO & Co-Founder',
    // Premium placeholder image for Expert 2
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop', 
  }
];

const features = [
  { id: 1, title: 'Trusted Partner', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', iconColor: '#fce4e4', icon: '🤝' },
  { id: 2, title: 'Return Policy', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', iconColor: '#fef0d9', icon: '↩️' },
  { id: 3, title: '100% Organic Fresh', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', iconColor: '#d1efde', icon: '🌱' },
  { id: 4, title: 'Security Payments', text: 'Lorem ipsum dolor sit amet consectetur. Tortor tincidunt turpis arcu sit aenean ac. Euismod pharetra augue', iconColor: '#dbeafe', icon: '🛡️' },
];

const OurExperts = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', color: '#1f2937', backgroundColor: '#fafafa', overflowX: 'hidden' }}>
      
      {/* =========================================
          1. OUR PERFORMANCE SECTION
      ========================================= */}
      <section className="container-fluid mx-auto px-4 py-5" style={{ maxWidth: '1280px', backgroundColor: '#ffffff' }}>
        <div className="row align-items-center g-5">
          {/* Images Column */}
          <div className="col-12 col-lg-6 d-flex gap-3">
            <img 
              src={pouringSyrup} 
              alt="Pouring syrup" 
              className="rounded shadow-sm"
              style={{ width: '45%', objectFit: 'cover', height: '350px' }} 
            />
            <img 
              src={spicesFire} 
              alt="Spices and fire" 
              className="rounded shadow-sm"
              style={{ width: '55%', objectFit: 'cover', height: '400px', marginTop: '-20px' }} 
            />
          </div>
          
          {/* Text Column */}
          <div className="col-12 col-lg-6 px-lg-5">
            <span className="text-uppercase fw-bold text-muted" style={{ fontSize: '13px', letterSpacing: '1px' }}>Our Performance</span>
            <h2 className="fw-bolder mt-2 mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', lineHeight: '1.2' }}>
              <span style={{ color: '#2C7A3F' }}>Fresh, Pure, and Authentic-</span><br />
              <span style={{ color: '#2C7A3F' }}>The </span><span style={{ color: '#C42026' }}>True Taste of</span><br />
              <span style={{ color: '#C42026' }}>Tradition</span>
            </h2>
            <p className="text-muted mb-4" style={{ fontSize: '15px', lineHeight: '1.8' }}>
              Est ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.
            </p>
            <p className="text-muted" style={{ fontSize: '15px', lineHeight: '1.8' }}>
              Est ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          2. INFO BANNER SECTION (Green)
      ========================================= */}
      <section className="w-100 py-5" style={{ backgroundColor: '#d1efde' }}>
        <div className="container-fluid mx-auto px-4" style={{ maxWidth: '1280px' }}>
          <div className="row g-4">
            {infoBlocks.map((block) => (
              <div className="col-12 col-md-4" key={block.id}>
                <h5 className="fw-bold mb-3 text-uppercase" style={{ color: '#2C7A3F' }}>{block.title}</h5>
                <p className="text-muted" style={{ fontSize: '14px', lineHeight: '1.6', color: '#4b5563' }}>
                  {block.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          3. OUR TEAM SECTION
      ========================================= */}
      <section className="position-relative w-100 py-5" style={{ backgroundColor: '#ffffff' }}>
        {/* Faint Background Text */}
        <div 
          className="position-absolute w-100 text-center pointer-events-none" 
          style={{ top: '10%', fontSize: '12vw', fontWeight: '900', color: '#f3f4f6', zIndex: 0, userSelect: 'none', lineHeight: '1' }}
        >
          OUR TEAM
        </div>

        <div className="container-fluid mx-auto px-4 position-relative z-1" style={{ maxWidth: '1280px', paddingTop: '50px' }}>
          <div className="row g-5 align-items-center">
            
            {/* Team Text Left */}
            <div className="col-12 col-lg-5">
              <span className="text-uppercase fw-bold text-muted" style={{ fontSize: '13px', letterSpacing: '1px' }}>Our Team</span>
              <h2 className="fw-bolder mt-2 mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', lineHeight: '1.1' }}>
                <span style={{ color: '#2C7A3F' }}>Meet Our Expert</span><br />
                <span style={{ color: '#C42026' }}>Team</span>
              </h2>
              <p className="text-muted mb-4" style={{ fontSize: '15px', lineHeight: '1.8' }}>
                Proin ullamcorper pretium orci. Donec necscelerisque leo. Nam massa dolor imperdiet neccon sequato congue idsem. Maecenas malesuada faucibus finibus.
              </p>
              <p className="text-muted mb-5" style={{ fontSize: '15px', lineHeight: '1.8' }}>
                Proin ullamcorper pretium orci. Donec necscelerisque leo. Nam massa dolor imperdiet neccon sequato congue idsem. Maecenas malesuada faucibus finibus.
              </p>
              
              {/* Navigation Arrows */}
              <div className="d-flex gap-3">
                <button className="btn rounded-circle border d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', borderColor: '#2C7A3F', color: '#2C7A3F', backgroundColor: 'transparent' }}>
                  &#8249;
                </button>
                <button className="btn rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: '#2C7A3F', color: '#ffffff' }}>
                  &#8250;
                </button>
              </div>
            </div>

            {/* Team Cards Right */}
            <div className="col-12 col-lg-7">
              <div className="row g-4 justify-content-center">
                {teamMembers.map((member) => (
                  <div className="col-12 col-sm-6 d-flex justify-content-center" key={member.id}>
                    <div className="position-relative" style={{ width: '100%', maxWidth: '320px', borderRadius: '16px', overflow: 'hidden', paddingBottom: '30px' }}>
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-100"
                        style={{ height: '400px', objectFit: 'cover', borderRadius: '16px' }}
                      />
                      {/* Floating Info Card */}
                      <div 
                        className="position-absolute bg-white text-center shadow-sm" 
                        style={{ bottom: '0', left: '10%', right: '10%', borderRadius: '12px', padding: '15px' }}
                      >
                        <h6 className="fw-bold mb-1 m-0 text-uppercase" style={{ color: '#C42026', fontSize: '14px' }}>{member.name}</h6>
                        <p className="text-muted m-0 mb-2" style={{ fontSize: '12px' }}>{member.role}</p>
                        <div className="d-flex justify-content-center gap-3" style={{ color: '#2C7A3F', fontSize: '12px' }}>
                          <i className="fab fa-facebook-f cursor-pointer" style={{ cursor: 'pointer' }}>f</i>
                          <i className="fab fa-twitter cursor-pointer" style={{ cursor: 'pointer' }}>t</i>
                          <i className="fab fa-instagram cursor-pointer" style={{ cursor: 'pointer' }}>in</i>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          4. WHY CHOOSE US SECTION
      ========================================= */}
    </div>
  );
};

export default OurExperts;