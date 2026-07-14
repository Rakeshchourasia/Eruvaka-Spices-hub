import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const generateProducts = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: "100% Pure & Natural Ghee",
    category: i % 2 === 0 ? "Spices" : "Dairy",
    price: 299.00,
    rating: 4.2,
    image: `https://picsum.photos/200/200?random=${i}`, 
  }));
};

const AllProducts = () => {
  const [products] = useState(generateProducts());
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 
  
  // Initialize the navigate hook
  const navigate = useNavigate();

  const totalItems = products.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  return (
    <div className="position-relative w-100 pb-5" style={{ backgroundColor: '#fcfcfc', overflow: 'hidden' }}>
      
      {/* Background Watermark Text */}
      <div className="position-absolute top-0 start-0 w-100 overflow-hidden" style={{ pointerEvents: 'none', zIndex: 0 }}>
        <h1 className="fw-black text-muted opacity-25 m-0 pt-4" style={{ fontSize: '10rem', whiteSpace: 'nowrap', marginLeft: '-1rem', letterSpacing: '-5px' }}>
          FLAVORS OF MR RUC
        </h1>
      </div>

      <div className="container position-relative pt-5" style={{ zIndex: 10 }}>
        
        {/* Header Section */}
        <div className="mb-4">
          <p className="text-secondary mb-2 text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '2px' }}>Products</p>
          <h2 className="text-uppercase fw-bolder mb-4 display-6">
            <span style={{ color: '#c1121f' }}>FLAVORS OF </span>
            <span style={{ color: '#2b7a3b' }}>MR RUCHI</span>
          </h2>

          <p className="text-muted small border-top pt-3">
            We found <span className="fw-bold" style={{ color: '#c1121f' }}>{totalItems}</span> items for you!
          </p>
        </div>

        {/* Products Grid */}
        <div className="row g-4 mb-5">
          {currentProducts.map((product) => (
            <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              
              {/* Make the entire card clickable and add pointer cursor */}
              <div 
                className="card h-100 shadow-sm border-0 rounded-3"
                onClick={() => navigate(`/products/${product.id}`)}
                style={{ cursor: "pointer" }}
              >
                
                {/* Image Container */}
                <div className="position-relative d-flex align-items-center justify-content-center p-4 rounded-top" style={{ backgroundColor: '#dcf0e3', height: '220px' }}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                  />
                  
                  {/* Overlapping Rating Badge */}
                  <div className="position-absolute bg-white px-2 py-1 shadow-sm rounded border d-flex align-items-center gap-1" style={{ bottom: '-12px', right: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                    <Star size={12} fill="#ffb703" color="#ffb703" />
                    {product.rating}
                  </div>
                </div>

                {/* Product Details */}
                <div className="card-body d-flex flex-column pt-4">
                  <p className="text-muted mb-1" style={{ fontSize: '11px', fontWeight: '500' }}>{product.category}</p>
                  <h6 className="card-title fw-bold text-dark mb-3" style={{ fontSize: '13px', lineHeight: '1.4', minHeight: '36px' }}>
                    {product.name}
                  </h6>

                  {/* Weight Selector Dropdown - Added stopPropagation */}
                  <select 
                    className="form-select form-select-sm mb-3 shadow-none border-secondary-subtle" 
                    style={{ fontSize: '12px', cursor: 'pointer' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option>500 gm</option>
                    <option>250 gm</option>
                    <option>1 kg</option>
                  </select>

                  {/* Price and Add Icon */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-bold" style={{ color: '#c1121f', fontSize: '15px' }}>
                      Rs.{product.price.toFixed(2)}
                    </span>
                    <button 
                      className="btn rounded-circle p-1 d-flex align-items-center justify-content-center text-white" 
                      style={{ backgroundColor: '#2b7a3b', width: '28px', height: '28px' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Full Width Add to Cart - Added stopPropagation */}
                  <button 
                    className="btn w-100 text-white mt-auto fw-semibold" 
                    style={{ backgroundColor: '#2b7a3b', fontSize: '14px' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Section */}
        {totalPages > 1 && (
          <div className="d-flex align-items-center justify-content-center gap-2">
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="btn btn-outline-secondary border-secondary-subtle p-2 d-flex align-items-center"
            >
              <ChevronLeft size={16} />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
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
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="btn btn-outline-secondary border-secondary-subtle p-2 d-flex align-items-center"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllProducts;