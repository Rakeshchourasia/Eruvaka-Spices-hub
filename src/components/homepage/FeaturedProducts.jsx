import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';
import { getImageUrl } from '../../utils/getImageUrl';
import { toast } from 'react-hot-toast';

const FeaturedProducts = () => {
  const { products, loading, fetchProducts } = useProducts();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products.length]);

  // Show up to 8 featured products
  const featured = products.slice(0, 8);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  if (loading && featured.length === 0) {
    return (
      <section className="position-relative w-100 py-5 px-3 px-sm-4 px-lg-5 user-select-none overflow-hidden"
               style={{ background: '#F8F9FA', fontFamily: 'sans-serif' }}>
        <div className="mw-7xl mx-auto position-relative z-10">
          <div className="text-center mb-5">
            <h2 className="fw-black text-uppercase tracking-tight" style={{ fontSize: '2rem' }}>
              <span style={{ color: '#2D7A42' }}>FEATURED</span>{' '}
              <span style={{ color: '#C42026' }}>PRODUCTS</span>
            </h2>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="col">
                <div className="card border-0 shadow-sm rounded-3" style={{ height: '380px' }}>
                  <div className="placeholder-glow p-4" style={{ backgroundColor: '#dcf0e3', height: '200px', borderRadius: '12px 12px 0 0' }}>
                    <span className="placeholder col-12 h-100 rounded"></span>
                  </div>
                  <div className="card-body">
                    <span className="placeholder col-4 mb-2"></span>
                    <span className="placeholder col-8 mb-3"></span>
                    <span className="placeholder col-5"></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (featured.length === 0) return null;

  return (
    <section className="position-relative w-100 py-5 px-3 px-sm-4 px-lg-5 user-select-none overflow-hidden"
             style={{ background: '#F8F9FA', fontFamily: 'sans-serif' }}>

      {/* Faint Background Watermark */}
      <div className="section-watermark">
        <span>PRODUCTS</span>
      </div>

      <div className="mw-7xl mx-auto position-relative z-10">

        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="fw-black text-uppercase tracking-tight" style={{ fontSize: '2rem' }}>
            <span style={{ color: '#2D7A42' }}>FEATURED</span>{' '}
            <span style={{ color: '#C42026' }}>PRODUCTS</span>
          </h2>
        </div>

        {/* 4-Column Product Grid */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
          {featured.map((product) => {
            const displayPrice = product.newPrice ?? product.oldPrice ?? 0;
            const imageSrc = product.images && product.images.length > 0
              ? getImageUrl(product.images[0])
              : 'https://via.placeholder.com/200';

            return (
              <div key={product._id} className="col">
                <div className="product-card h-100"
                     onClick={() => navigate(`/products/${product._id}`)}
                     style={{ cursor: 'pointer' }}>

                  {/* Image Wrapper */}
                  <div className="product-img-wrapper bg-mint">
                    <img src={imageSrc} alt={product.name} className="prod-img"
                         onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/200'; }} />
                    <button className="heart-btn" onClick={(e) => e.stopPropagation()}>
                      <Star size={14} fill="#FFB800" color="#FFB800" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <span className="text-xs fw-black text-muted d-block mb-1">{product.category}</span>
                      <h3 className="fw-black text-dark mb-2 line-clamp-1 leading-snug" style={{ fontSize: '0.875rem' }}>
                        {product.name}
                      </h3>

                      {/* Weight & Rating */}
                      <div className="d-flex align-items-center gap-3 text-xs fw-black text-muted mb-3">
                        {product.grams && <span>{product.grams}g</span>}
                        <span className="d-flex align-items-center gap-1 fw-black" style={{ color: '#FFB800' }}>
                          <Star size={13} style={{ fill: '#FFB800', color: '#FFB800' }} /> 4.5
                        </span>
                      </div>
                    </div>

                    {/* Price + Action */}
                    <div className="d-flex align-items-center justify-content-between pt-2" style={{ borderTop: '1px solid rgba(249,250,251,0.5)' }}>
                      <div>
                        <span className="fw-black" style={{ fontSize: '1rem', color: '#C42026' }}>Rs.{displayPrice.toFixed(2)}</span>
                        {product.oldPrice && product.oldPrice > displayPrice && (
                          <span className="text-muted text-decoration-line-through ms-2" style={{ fontSize: '0.75rem' }}>
                            Rs.{product.oldPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <button className="circle-plus-btn" onClick={(e) => handleAddToCart(e, product)}>
                        <Plus size={16} strokeWidth={3} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;