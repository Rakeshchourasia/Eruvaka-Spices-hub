import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { getImageUrl } from '../../utils/getImageUrl';

import catNew from '../../assets/cat-new.png';
import catSpices from '../../assets/cat-spices.png';
import catPickles from '../../assets/cat-pickles.png';
import catSweets from '../../assets/cat-sweets.png';
import catMixes from '../../assets/cat-mixes.png';
import spoonSpices from '../../assets/spoon-spices.png';

const TopCategories = () => {
  const [activeCategory, setActiveCategory] = useState(3);

  const categories = [
    { id: 1, name: 'New Arrivals',  img: catNew,     circleBg: '#FFEBEE' },
    { id: 2, name: 'Spices',        img: catSpices,  circleBg: '#E8F5E9' },
    { id: 3, name: 'Pickles',       img: catPickles, circleBg: 'rgba(255,255,255,0.15)' },
    { id: 4, name: 'Sweets',        img: catSweets,  circleBg: '#FFF8E1' },
    { id: 5, name: 'Instant Mixes', img: catMixes,   circleBg: '#FCE4EC' },
  ];

  const { products, fetchProducts } = useProducts();
  const navigate = useNavigate();

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products.length]);

  // Using the first 4 products as best sellers for now
  const dbBestSellers = products.slice(0, 4);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        background: '#F8F9FA',
        padding: '64px 0',
        fontFamily: 'sans-serif',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* ── Responsive Styles ── */}
      <style>
        {`
          .bs-card-inner {
            background: #fff;
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.04);
            transition: transform 0.2s, box-shadow 0.2s;
            height: 100%;
            display: flex;
            flex-direction: column;
          }
          .bs-card-inner:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          }
          
          /* Mobile & Tablet Layout Adjustments */
          @media (max-width: 992px) {
            .bs-layout-wrapper {
              display: flex;
              flex-direction: column;
            }
            .bs-green-panel {
              position: relative !important;
              width: 100% !important;
              border-radius: 28px !important;
              min-height: 280px !important;
              margin-bottom: 32px;
            }
            .bs-right-content {
              padding-left: 0 !important;
            }
            .vertical-watermark {
              writing-mode: horizontal-tb !important;
              transform: none !important;
              font-size: clamp(2rem, 6vw, 3rem) !important;
              letter-spacing: 6px !important;
              width: 100%;
              text-align: center;
              top: 20px !important;
              left: 0 !important;
            }
            .spoon-img-container {
              bottom: -30px !important;
              left: 0 !important;
              width: 100% !important;
            }
            .bs-header-title {
              padding-left: 0 !important;
              text-align: center;
            }
          }

          /* Category Card scroll snap for mobile */
          .cat-scroll-container {
            display: flex;
            gap: 20px;
            overflow-x: auto;
            padding-bottom: 16px;
            padding-top: 8px;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .cat-scroll-container::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      {/* ── Watermark Background Typography ── */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '100%',
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ fontSize: 'clamp(5rem, 12vw, 13rem)', fontWeight: 900, color: 'rgba(200,200,200,0.35)', letterSpacing: '-2px', lineHeight: 1, whiteSpace: 'nowrap', marginTop: '-16px', marginLeft: '12px' }}>
          THE TASTE OF TRUE
        </span>
        <span style={{ fontSize: 'clamp(5rem, 12vw, 13rem)', fontWeight: 900, color: 'rgba(200,200,200,0.35)', letterSpacing: '-2px', lineHeight: 1, whiteSpace: 'nowrap', textAlign: 'right', marginBottom: '-16px', marginRight: '12px' }}>
          BEST SELLERS
        </span>
      </div>

      {/* ── Main Content (Increased max width from 1200 to 1350px for wider cards) ── */}
      <div style={{ maxWidth: '1350px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 10 }}>

        {/* ════════════ TOP CATEGORIES ════════════ */}
        <div style={{ marginBottom: '72px' }}>
          {/* Header row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.5px', margin: 0 }}>
              <span style={{ color: '#C42026' }}>TOP</span>{' '}
              <span style={{ color: '#2D7A42' }}>CATEGORIES</span>
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="chevron-btn-outline" style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ChevronLeft size={20} strokeWidth={2.5} /></button>
              <button className="chevron-btn-filled" style={{ background: '#2D7A42', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ChevronRight size={20} strokeWidth={2.5} /></button>
            </div>
          </div>

          {/* Blue separator */}
          <div style={{ width: '100%', height: '4px', background: '#007AFF', marginBottom: '28px' }} />

          {/* Category cards */}
          <div className="cat-scroll-container">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cat-card ${isActive ? 'active-cat' : ''}`}
                  style={{
                    flex: '0 0 auto',
                    cursor: 'pointer',
                    padding: '16px',
                    borderRadius: '16px',
                    background: isActive ? '#2D7A42' : '#fff',
                    color: isActive ? '#fff' : '#333',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <h3 style={{ fontWeight: 800, fontSize: '1rem', lineHeight: 1.3, margin: 0 }}>{cat.name}</h3>
                  <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flexGrow: 1, marginTop: '8px' }}>
                    <div style={{ position: 'absolute', bottom: '-4px', width: '120px', height: '120px', borderRadius: '50%', background: isActive ? 'rgba(255,255,255,0.15)' : cat.circleBg }} />
                    <img src={cat.img} alt={cat.name} style={{ position: 'relative', zIndex: 1, width: '120px', height: '120px', objectFit: 'contain', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ════════════ BEST SELLERS ════════════ */}
        <div className="bs-layout-wrapper" style={{ position: 'relative', minHeight: '520px' }}>

          {/* Green left panel — width reduced to 26% for more product space */}
          <div
            className="bs-green-panel"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '26%',
              height: '100%',
              background: '#2D7A42',
              borderRadius: '0 28px 28px 0',
              boxShadow: '4px 0 24px rgba(45,122,66,0.18)',
              overflow: 'hidden',
              zIndex: 0,
            }}
          >
            {/* Vertical watermark text */}
            <div className="vertical-watermark" style={{ position: 'absolute', left: '18px', top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
              <span style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, color: 'rgba(255,255,255,0.1)', letterSpacing: '12px', textTransform: 'uppercase', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                CATEGORIES
              </span>
            </div>

            {/* Wooden spoon image */}
            <div className="spoon-img-container" style={{ position: 'absolute', bottom: '-20px', left: '-30px', width: '145%', display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
              <img src={spoonSpices} alt="Wooden spoon with spices" style={{ width: '100%', height: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.3))' }} />
            </div>
          </div>

          {/* Right content — padding reduced to 28% to match new panel width */}
          <div className="bs-right-content" style={{ position: 'relative', zIndex: 10, paddingLeft: '28%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '520px' }}>

            {/* Section header */}
            <div className="bs-header-title" style={{ paddingLeft: '28px', marginBottom: '24px', paddingTop: '16px' }}>
              <h2 style={{ fontSize: '2.1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.5px', margin: 0 }}>
                <span style={{ color: '#2D7A42' }}>BEST</span>{' '}
                <span style={{ color: '#C42026' }}>SELLERS</span>
              </h2>
            </div>

            {/* Product cards grid */}
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 ps-lg-3 mx-0">
              {dbBestSellers.map((product) => {
                const displayPrice = product.newPrice ?? product.oldPrice ?? 0;
                const imageSrc = product.images && product.images.length > 0
                  ? getImageUrl(product.images[0])
                  : 'https://placehold.co/200';

                return (
                  <div key={product._id} className="col">
                    <div className="bs-card-inner">
                      {/* Product image (Square placeholder style) */}
                      <div style={{ width: '100%', aspectRatio: '1/1', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', overflow: 'hidden' }}>
                        <img 
                          src={imageSrc} 
                          alt={product.name} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200'; }} 
                        />
                      </div>

                      {/* Product info */}
                      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                        <div>
                          <span style={{ fontSize: '10px', fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: '4px' }}>
                            {product.category || 'CATEGORY'}
                          </span>
                          <h4 style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1a1a1a', margin: '0 0 8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {product.name}
                          </h4>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                            {product.oldPrice && product.oldPrice > displayPrice && (
                              <span style={{ fontSize: '11px', fontWeight: 700, color: '#bbb', textDecoration: 'line-through' }}>Rs.{product.oldPrice.toFixed(2)}</span>
                            )}
                            <span style={{ fontSize: '1rem', fontWeight: 900, color: '#C42026' }}>Rs.{displayPrice.toFixed(2)}</span>
                          </div>
                          <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
                            {[...Array(5)].map((_, i) => {
                              const rating = product.rating || 4.5;
                              return (
                                <Star key={i} size={13} style={{ fill: i < Math.floor(rating) ? '#FFB800' : '#e0e0e0', color: i < Math.floor(rating) ? '#FFB800' : '#e0e0e0' }} />
                              );
                            })}
                          </div>
                        </div>
                        <button 
                          onClick={() => navigate(`/products/${product._id}`)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '13px', color: '#2D7A42', textDecoration: 'none', transition: 'transform 0.2s', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
                          Shop Now <ArrowRight size={15} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '36px' }}>
              <button
                onClick={() => navigate('/products')}
                style={{ background: '#2D7A42', color: '#fff', fontWeight: 800, fontSize: '14px', padding: '14px 42px', borderRadius: '999px', border: 'none', cursor: 'pointer', boxShadow: '0 4px 16px rgba(45,122,66,0.28)', transition: 'background 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#1e5c30'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(45,122,66,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#2D7A42'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(45,122,66,0.28)'; }}
              >
                All Products
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TopCategories;