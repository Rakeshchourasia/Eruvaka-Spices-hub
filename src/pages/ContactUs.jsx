import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhyChooseUs from '../components/homepage/WhyChooseUs';

const ContactUs = () => {
  const brandGreen = '#287343';
  const brandRed = '#ba3228';
  const bgLightGreen = '#dcf0e2';

  return (
    <div className="bg-white pb-5">
      {/* 
        Custom Styles for Premium Feel 
      */}
      <style>
        {`
          .brand-input:focus {
            border-color: ${brandGreen} !important;
            box-shadow: 0 0 0 0.25rem rgba(40, 115, 67, 0.25) !important;
          }
          .hover-shadow-card {
            transition: all 0.3s ease-in-out;
          }
          .hover-shadow-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 .5rem 1rem rgba(0,0,0,.08) !important;
          }
          .btn-brand {
            background-color: ${brandGreen};
            color: white;
            transition: all 0.3s ease;
          }
          .btn-brand:hover {
            background-color: #1e5c35;
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(40, 115, 67, 0.3);
          }
        `}
      </style>

      <Navbar />
      
      {/* Header Banner Section */}
      <div
        className="w-100 py-5 px-4 px-md-5 position-relative"
        style={{ backgroundColor: bgLightGreen, borderBottom: `4px solid #3ca0eb` }}
      >
        <div className="container position-relative text-center text-md-start my-md-4" style={{ zIndex: 10 }}>
          <h1 className="display-5 fw-bolder text-uppercase mb-2">
            <span style={{ color: brandGreen }}>Contact </span>
            <span style={{ color: brandRed }}>Us</span>
          </h1>
          <div className="fw-semibold mt-3" style={{ letterSpacing: '0.5px', fontSize: '0.9rem' }}>
            <span
              className="text-decoration-none"
              style={{ color: brandRed, cursor: 'pointer', transition: '0.2s' }}
              onMouseOver={(e) => (e.target.style.color = '#8a251d')}
              onMouseOut={(e) => (e.target.style.color = brandRed)}
            >
              Home
            </span>
            <span className="text-secondary mx-3">›</span>
            <span className="text-secondary">Contact Us</span>
          </div>
        </div>
      </div>

      {/* How Can We Help Section */}
      <div className="container mt-5 pt-lg-5">
        <div className="row g-5 align-items-start">
          {/* Left Column: Titles & Intro */}
          <div className="col-lg-5">
            <p className="text-muted small fw-bold text-uppercase mb-2 tracking-wide" style={{ letterSpacing: '1px' }}>
              How can we help you?
            </p>
            <h2 className="fw-bolder text-uppercase mb-4 display-6" style={{ lineHeight: '1.2' }}>
              <span style={{ color: brandGreen }}>Let us know how </span>
              <span style={{ color: brandRed }}>we can help you</span>
            </h2>
            <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
              Proin ullamcorper pretium orci. Donec necscelerisque leo. Nam massa dolor imperdiet neccon sequata congue idsem. Maecenas malesuada faucibus finibus.
            </p>
            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
              Proin ullamcorper pretium orci. Donec necscelerisque leo. Nam massa dolor imperdiet neccon sequata congue idsem. Maecenas malesuada faucibus finibus.
            </p>
          </div>

          {/* Right Column: 2x2 Feature Grid */}
          <div className="col-lg-7">
            <div className="row g-4 pt-2">
              {[
                { title: "1. Pure & Authentic Spices", desc: "We bring you fresh, natural chilli powder and spices sourced directly from trusted farmers—no compromise on quality." },
                { title: "2. Convenience at your Doorstep", desc: "Order online with ease and get your favorite spices delivered quickly, saving time and effort." },
                { title: "3. Affordable & Transparent Pricing", desc: "We ensure fair prices with no hidden costs, giving you the best value for every purchase." },
                { title: "4. Sustainability & Trust", desc: "Supporting local farmers and using eco-friendly packaging, we make every purchase a step toward a healthier community." }
              ].map((feature, idx) => (
                <div className="col-md-6" key={idx}>
                  <div className="h-100 p-4 rounded-3 hover-shadow-card bg-white border border-light shadow-sm">
                    <h5 className="fw-bold text-uppercase mb-3" style={{ color: brandGreen, fontSize: '1.1rem' }}>
                      {feature.title}
                    </h5>
                    <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Google Map Section */}
      <div className="w-100 mt-5 pt-4 mb-5">
        <iframe
          title="Office Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.5228189033334!2d-87.62510262334812!3d41.88698146515093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cacfa7564d7%3A0xcfdc4c7987e9ecf2!2s205%20N%20Michigan%20Ave%20%23810%2C%20Chicago%2C%20IL%2060601%2C%20USA!5e0!3m2!1sen!2sin!4v1714500000000!5m2!1sen!2sin"
          className="w-100 shadow-sm"
          style={{ height: '400px', minHeight: '40vh', border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Office Locations Section */}
      <div className="container mb-5 pb-lg-5 border-bottom">
        <div className="row g-4 text-center text-md-start justify-content-center">
          {[
            { title: 'HEAD-OFFICE', email: 'contact@Evara.com' },
            { title: 'PROCESSING UNIT', email: 'contact@Evara.com' },
            { title: 'STORE', email: 'contact@Evara.com' },
          ].map((location, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="p-4 rounded-3 hover-shadow-card h-100">
                <h5 className="fw-bold text-uppercase mb-4" style={{ letterSpacing: '0.5px' }}>{location.title}</h5>
                <p className="text-muted small mb-1">205 North Michigan Avenue, Suite 810</p>
                <p className="text-muted small mb-3">Chicago, 60601, USA</p>
                <p className="text-muted small mb-2">
                  <span className="fw-bold text-dark me-2">Phone:</span> (123) 456-7890
                </p>
                <p className="text-muted small mb-4">
                  <span className="fw-bold text-dark me-2">Email:</span> {location.email}
                </p>
                <button className="btn btn-brand btn-sm px-4 py-2 rounded-2 fw-semibold d-inline-flex align-items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                  </svg>
                  View map
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="container position-relative my-5 pt-4 pb-5">
        <div 
          className="position-absolute top-0 start-50 translate-middle-x w-100 text-center d-none d-md-block" 
          style={{ zIndex: 0, opacity: 0.03, pointerEvents: 'none', marginTop: '-10px' }}
        >
          <h1 className="fw-bold text-uppercase" style={{ fontSize: '8vw', whiteSpace: 'nowrap' }}>
            Drop us a line
          </h1>
        </div>

        <div className="row g-5 position-relative align-items-center" style={{ zIndex: 1 }}>
          {/* Form Column */}
          <div className="col-lg-7">
            <div className="pe-lg-4">
              <p className="text-muted small fw-bold text-uppercase mb-2" style={{ letterSpacing: '1px' }}>Contact Form</p>
              <h2 className="fw-bolder text-uppercase mb-3 display-6">
                <span style={{ color: brandGreen }}>Drop us a </span>
                <span style={{ color: brandRed }}>line</span>
              </h2>
              <p className="text-muted small mb-5" style={{ fontSize: '0.95rem' }}>
                Proin ullamcorper pretium orci. Donec necscelerisque leo. Nam massa dolor imperdiet
              </p>

              <form>
                <div className="row g-4 mb-4">
                  <div className="col-md-6">
                    <input type="text" className="form-control brand-input py-3 px-4 shadow-sm border-0 bg-light rounded-3" placeholder="First Name" />
                  </div>
                  <div className="col-md-6">
                    <input type="email" className="form-control brand-input py-3 px-4 shadow-sm border-0 bg-light rounded-3" placeholder="Your Email" />
                  </div>
                </div>
                <div className="row g-4 mb-4">
                  <div className="col-md-6">
                    <input type="tel" className="form-control brand-input py-3 px-4 shadow-sm border-0 bg-light rounded-3" placeholder="Your Phone" />
                  </div>
                  <div className="col-md-6">
                    <input type="text" className="form-control brand-input py-3 px-4 shadow-sm border-0 bg-light rounded-3" placeholder="Subject" />
                  </div>
                </div>
                <div className="mb-4">
                  <textarea className="form-control brand-input py-3 px-4 shadow-sm border-0 bg-light rounded-3" rows="6" placeholder="Message"></textarea>
                </div>
                <button 
                  type="submit" 
                  className="btn btn-brand px-5 py-3 rounded-3 fw-bold text-uppercase"
                  style={{ letterSpacing: '0.5px' }}
                >
                  Send message
                </button>
              </form>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-5 d-none d-lg-block">
            <div className="h-100 w-100 overflow-hidden rounded-4 shadow-lg position-relative" style={{ minHeight: '600px' }}>
              <img 
                src="http://googleusercontent.com/image_collection/image_retrieval/1770660013990850822" 
                alt="Male Contact representative" 
                className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover hover-shadow-card"
                style={{ transformOrigin: 'center' }}
              />
            </div>
          </div>
        </div>
      </div>

      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default ContactUs;