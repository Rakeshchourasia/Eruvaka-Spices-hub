import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Star, ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';
import { getImageUrl } from '../../utils/getImageUrl';
import { toast } from 'react-hot-toast';

import spicePlatterImg from '../../assets/platter-aromatic-spices.png';

const NewArrivals = () => {
  const { products, fetchProducts, fetchProductsByCategory } = useProducts();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const tabs = ['All', 'Pickles', 'Spices', 'Sweets'];
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products.length]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === 'All') {
      fetchProducts();
    } else {
      fetchProductsByCategory(tab);
    }
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  // Show latest 3 products (sorted by creation date, backend already sorts)
  const latestProducts = products.slice(0, 3);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        background: '#F8F9FA',
        padding: '64px 16px',
        fontFamily: 'sans-serif',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Giant Background Watermark */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'hidden', pointerEvents: 'none', display: 'flex', justifyContent: 'center', zIndex: 0 }}>
        <span style={{ fontSize: 'clamp(7.5rem, 12vw, 15rem)', fontWeight: 900, color: 'rgba(229,231,235,0.4)', letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap', marginTop: '-6px' }}>
          POPULAR PRODUCTS
        </span>
      </div>

      <div style={{ maxWidth: '80rem', margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Main Split Container */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'stretch' }}>

          {/* LEFT SIDE: Tabs + Cards (~63%) */}
          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

            <div>
              {/* Section Header */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: 'clamp(1.875rem, 4vw, 2.5rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.025em', margin: 0 }}>
                  <span style={{ color: '#2D7A42' }}>NEW</span>{' '}
                  <span style={{ color: '#1f2937' }}>ARRIVALS</span>
                </h2>
              </div>

              {/* Sub-Navigation Tabs */}
              <div style={{ borderBottom: '1px solid #e5e7eb', marginBottom: '2rem' }}>
                <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }}>
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <li
                        key={tab}
                        onClick={() => handleTabClick(tab)}
                        className={`nav-tab-item ${isActive ? 'active' : ''}`}
                      >
                        {tab}
                        {isActive && <div className="nav-tab-underline"></div>}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 3-Column Product Cards */}
              <div className="row row-cols-3 g-3 g-md-4 mx-0">
                {latestProducts.length > 0 ? latestProducts.map((product) => {
                  const displayPrice = product.newPrice ?? product.oldPrice ?? 0;
                  const imageSrc = product.images && product.images.length > 0
                    ? getImageUrl(product.images[0])
                    : 'https://via.placeholder.com/200';

                  return (
                    <div key={product._id} className="col px-2">
                      <div
                        style={{ background: '#fff', borderRadius: '1rem', border: '1px solid rgba(229,231,235,0.8)', padding: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '340px', cursor: 'pointer' }}
                        onClick={() => navigate(`/products/${product._id}`)}
                      >
                        {/* Card Top */}
                        <div style={{ position: 'relative', width: '100%', height: '10rem', background: '#FEEFCF', borderRadius: '0.75rem', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', marginBottom: '0.75rem' }}>
                          <img src={imageSrc} alt={product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                               onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/200'; }} />
                          <button
                            style={{ position: 'absolute', top: '0.625rem', right: '0.625rem', width: '1.75rem', height: '1.75rem', background: '#fff', borderRadius: '50%', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d1d5db', border: 'none', cursor: 'pointer' }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Heart size={15} strokeWidth={2.2} />
                          </button>
                        </div>

                        {/* Card Bottom */}
                        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                          <div>
                            <span style={{ display: 'block', fontSize: '11px', fontWeight: 800, color: '#9ca3af', marginBottom: '2px' }}>{product.category}</span>
                            <h4 style={{ fontWeight: 800, color: '#111', fontSize: '0.875rem', margin: '0 0 4px' }}>{product.name}</h4>
                            <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: 900, color: '#C42026', marginBottom: '8px' }}>Rs.{displayPrice.toFixed(2)}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                              {[...Array(4)].map((_, i) => (
                                <Star key={i} size={14} style={{ fill: '#FFB800', color: '#FFB800' }} />
                              ))}
                            </div>
                          </div>
                          <div style={{ paddingTop: '8px' }}>
                            <button className="add-cart-btn" onClick={(e) => handleAddToCart(e, product)}>Add to Cart</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="col-12 text-center py-4 text-muted">No products found</div>
                )}
              </div>
            </div>

            {/* Bottom Carousel Chevrons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '2rem', paddingRight: '4px' }}>
              <button className="chevron-btn-outline"><ChevronLeft size={18} strokeWidth={2.5} /></button>
              <button className="chevron-btn-filled"><ChevronRight size={18} strokeWidth={2.5} /></button>
            </div>

          </div>


          {/* RIGHT SIDE: Promo Banner (~37%) */}
          <div style={{ flexShrink: 0, width: '37%', display: 'flex' }}>
            <div
              style={{
                width: '100%',
                background: 'linear-gradient(to bottom, #D8690F, #BD370C, #92140C)',
                borderRadius: '1.5rem',
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 20px 25px rgba(0,0,0,0.15)',
                color: '#fff',
                minHeight: '440px',
              }}
              onMouseEnter={e => e.currentTarget.querySelector('.promo-platter') && (e.currentTarget.querySelector('.promo-platter').style.transform = 'rotate(12deg)')}
              onMouseLeave={e => e.currentTarget.querySelector('.promo-platter') && (e.currentTarget.querySelector('.promo-platter').style.transform = 'rotate(0deg)')}
            >
              {/* Glow */}
              <div style={{ position: 'absolute', top: '33%', right: 0, width: '20rem', height: '20rem', background: '#FF3B00', filter: 'blur(70px)', opacity: 0.25, pointerEvents: 'none' }}></div>

              {/* Top Text */}
              <div style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: '8px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>Our Pure &amp; Natural</span>

                <div style={{ background: '#F69E1E', color: '#fff', fontWeight: 900, fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', padding: '4px 28px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '-0.025em', boxShadow: '0 4px 6px rgba(0,0,0,0.2)', marginBottom: '8px' }}>
                  AROMATIC
                </div>

                <span style={{ color: '#FBBF24', fontSize: '1.25rem', fontWeight: 900, letterSpacing: '0.025em', marginBottom: '1.5rem' }}>Spices</span>

                <button
                  onClick={() => navigate('/products')}
                  style={{ background: '#A41C12', border: '1px solid #E75141', color: '#fff', fontWeight: 800, fontSize: '0.75rem', padding: '0.75rem 1.75rem', borderRadius: '9999px', boxShadow: '0 4px 6px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#86150D'}
                  onMouseLeave={e => e.currentTarget.style.background = '#A41C12'}
                >
                  <ArrowRight size={16} strokeWidth={2} /> Shop Now
                </button>
              </div>

              {/* Platter Graphic */}
              <div
                className="promo-platter"
                style={{ position: 'absolute', bottom: '-6rem', left: '-5rem', width: '95%', maxWidth: '340px', pointerEvents: 'none', zIndex: 10, transition: 'transform 0.7s' }}
              >
                <img src={spicePlatterImg} alt="Assorted Indian Spices Platter" style={{ width: '100%', height: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 25px 25px rgba(0,0,0,0.15))' }} />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default NewArrivals;