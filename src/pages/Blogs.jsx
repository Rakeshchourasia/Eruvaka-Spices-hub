import React from 'react';

const Blogs = () => {
  return (
    <section className="min-vh-75 d-flex align-items-center justify-content-center px-3 py-5" style={{ background: '#f8fafc' }}>
      <div className="text-center" style={{ maxWidth: '40rem' }}>
        <p className="text-uppercase fw-bold mb-3" style={{ color: '#2D7A42', letterSpacing: '0.2em' }}>Blogs</p>
        <h1 className="fw-black mb-3" style={{ fontSize: '2rem', color: '#111827' }}>Latest stories and updates</h1>
        <p className="text-muted mb-0" style={{ fontSize: '1rem' }}>
          This section can host articles, news, and product highlights.
        </p>
      </div>
    </section>
  );
};

export default Blogs;
