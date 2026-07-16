import React from 'react';

const EmptyProducts = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <h4 className="text-muted fw-bold mb-3">No Products Found</h4>
      <p className="text-secondary">We couldn't find any products matching your criteria.</p>
    </div>
  );
};

export default EmptyProducts;
