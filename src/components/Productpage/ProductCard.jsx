import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { toast } from 'react-hot-toast';
import { getImageUrl } from '../../utils/getImageUrl';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  const imageSrc = product.images && product.images.length > 0 
    ? getImageUrl(product.images[0])
    : 'https://via.placeholder.com/200';

  // Use newPrice from backend, fallback to oldPrice
  const displayPrice = product.newPrice ?? product.oldPrice ?? 0;

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div 
        className="card h-100 shadow-sm border-0 rounded-3"
        onClick={() => navigate(`/products/${product._id}`)}
        style={{ cursor: "pointer" }}
      >
        <div className="position-relative d-flex align-items-center justify-content-center p-4 rounded-top" style={{ backgroundColor: '#dcf0e3', height: '220px' }}>
          <img 
            src={imageSrc} 
            alt={product.name} 
            className="img-fluid rounded"
            style={{ maxHeight: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://via.placeholder.com/200';
            }}
          />
          <div className="position-absolute bg-white px-2 py-1 shadow-sm rounded border d-flex align-items-center gap-1" style={{ bottom: '-12px', right: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>
            <Star size={12} fill="#ffb703" color="#ffb703" />
            {product.rating || "4.5"}
          </div>
        </div>

        <div className="card-body d-flex flex-column pt-4">
          <p className="text-muted mb-1" style={{ fontSize: '11px', fontWeight: '500' }}>{product.category || 'Category'}</p>
          <h6 className="card-title fw-bold text-dark mb-3" style={{ fontSize: '13px', lineHeight: '1.4', minHeight: '36px' }}>
            {product.name}
          </h6>

          {product.grams && (
            <span className="badge bg-light text-muted mb-3 align-self-start" style={{ fontSize: '11px' }}>
              {product.grams}g
            </span>
          )}

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <span className="fw-bold" style={{ color: '#c1121f', fontSize: '15px' }}>
                Rs.{displayPrice.toFixed(2)}
              </span>
              {product.oldPrice && product.oldPrice > displayPrice && (
                <span className="text-muted text-decoration-line-through ms-2" style={{ fontSize: '12px' }}>
                  Rs.{product.oldPrice.toFixed(2)}
                </span>
              )}
            </div>
            <button 
              className="btn rounded-circle p-1 d-flex align-items-center justify-content-center text-white" 
              style={{ backgroundColor: '#2b7a3b', width: '28px', height: '28px' }}
              onClick={handleAddToCart}
            >
              <Plus size={16} />
            </button>
          </div>

          <button 
            className="btn w-100 text-white mt-auto fw-semibold" 
            style={{ backgroundColor: '#2b7a3b', fontSize: '14px' }}
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
