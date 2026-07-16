import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductPagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="d-flex align-items-center justify-content-center gap-2">
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="btn btn-outline-secondary border-secondary-subtle p-2 d-flex align-items-center"
      >
        <ChevronLeft size={16} />
      </button>
      
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className="btn fw-semibold"
          style={{ 
            width: '36px', 
            height: '36px',
            backgroundColor: currentPage === page ? '#2b7a3b' : 'transparent',
            color: currentPage === page ? 'white' : '#6c757d',
            border: `1px solid ${currentPage === page ? '#2b7a3b' : '#dee2e6'}`
          }}
        >
          {page}
        </button>
      ))}

      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="btn btn-outline-secondary border-secondary-subtle p-2 d-flex align-items-center"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default ProductPagination;
