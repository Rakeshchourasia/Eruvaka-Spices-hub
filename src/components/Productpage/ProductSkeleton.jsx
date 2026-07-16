import React from 'react';

const ProductSkeleton = () => {
  const skeletonArray = Array.from({ length: 8 });

  return (
    <div className="row g-4 mb-5">
      {skeletonArray.map((_, index) => (
        <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="card h-100 shadow-sm border-0 rounded-3 placeholder-glow">
            <div className="position-relative d-flex align-items-center justify-content-center p-4 rounded-top placeholder" style={{ height: '220px', backgroundColor: '#e9ecef', opacity: 0.5 }}>
            </div>
            <div className="card-body d-flex flex-column pt-4">
              <span className="placeholder col-4 mb-2"></span>
              <span className="placeholder col-8 mb-4"></span>
              <span className="placeholder col-12 mb-3" style={{ height: '30px' }}></span>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="placeholder col-4"></span>
                <span className="placeholder rounded-circle" style={{ width: '28px', height: '28px' }}></span>
              </div>
              <span className="placeholder col-12 mt-auto" style={{ height: '38px' }}></span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;
