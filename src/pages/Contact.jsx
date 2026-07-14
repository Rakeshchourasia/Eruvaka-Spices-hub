import React from 'react';

const Contact = () => {
  return (
    <section className="min-vh-75 d-flex align-items-center justify-content-center px-3 py-5" style={{ background: '#f8fafc' }}>
      <div className="text-center" style={{ maxWidth: '40rem' }}>
        <p className="text-uppercase fw-bold mb-3" style={{ color: '#2D7A42', letterSpacing: '0.2em' }}>Contact</p>
        <h1 className="fw-black mb-3" style={{ fontSize: '2rem', color: '#111827' }}>Get in touch with Eruvaka</h1>
        <p className="text-muted mb-0" style={{ fontSize: '1rem' }}>
          Reach out for product questions, support, or business inquiries.
        </p>
      </div>
    </section>
  );
};

export default Contact;
