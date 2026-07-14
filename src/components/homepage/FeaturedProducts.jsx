import React from 'react';
import { Heart, Star, Plus, Minus, ChevronDown } from 'lucide-react';

import gheeJarImg from '../../assets/prod-ghee-jar.png';
import gheePourImg from '../../assets/prod-ghee-pour.png';
import sweetsBoxImg from '../../assets/prod-sweets-box.png';
import pickleJarImg from '../../assets/prod-chicken.png';
import milletMixImg from '../../assets/prod-millet-mix.png';
import chilliPktImg from '../../assets/prod-chilli.png';

const FeaturedProducts = () => {
  const products = [
    { id: 1, category: 'Dairy',        name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4,   img: gheeJarImg,  variant: 'detailed', bgType: 'mint' },
    { id: 2, category: 'Dairy',        name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: gheePourImg,  variant: 'standard', bgType: 'photo',          ctaType: 'plus' },
    { id: 3, category: 'Sweets',       name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: sweetsBoxImg, variant: 'standard', bgType: 'mint',           ctaType: 'qty', qty: 1 },
    { id: 4, category: 'Pickles',      name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: pickleJarImg, variant: 'standard', bgType: 'mint',           ctaType: 'plus' },
    { id: 5, category: 'Instant mix',  name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: milletMixImg, variant: 'standard', bgType: 'mint-with-blob', ctaType: 'qty', qty: 1 },
    { id: 6, category: 'Spices',       name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: chilliPktImg, variant: 'standard', bgType: 'mint',           ctaType: 'plus' },
    { id: 7, category: 'Sweets',       name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: sweetsBoxImg, variant: 'standard', bgType: 'mint',           ctaType: 'qty', qty: 1 },
    { id: 8, category: 'Pickles',      name: '100% Pure & Natural Ghee', price: '299.00', weight: '250 gm', rating: 4.2, img: pickleJarImg, variant: 'standard', bgType: 'mint',           ctaType: 'plus' },
  ];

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
          {products.map((prod) => (
            <div key={prod.id} className="col">
              <div className="product-card h-100">
                
                {/* Image Wrapper */}
                <div className={`product-img-wrapper ${prod.bgType === 'mint' || prod.bgType === 'mint-with-blob' ? 'bg-mint' : prod.bgType === 'photo' ? 'bg-photo' : 'bg-mint'}`}>
                  
                  {/* Cyan blob for item #5 */}
                  {prod.bgType === 'mint-with-blob' && (
                    <div className="position-absolute rounded-circle" 
                         style={{ width: '8rem', height: '9rem', background: '#AEE5D8', filter: 'blur(2px)', transform: 'rotate(-12deg)' }}></div>
                  )}

                  {prod.bgType === 'photo' ? (
                    <img src={prod.img} alt={prod.name} className="position-absolute inset-0 w-100 h-100 object-cover" />
                  ) : (
                    <img src={prod.img} alt={prod.name} className="prod-img" />
                  )}

                  <button className="heart-btn">
                    <Heart size={16} strokeWidth={2} />
                  </button>
                </div>

                {/* Product Info */}
                {prod.variant === 'detailed' ? (
                  <div className="d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <span className="text-xs fw-black text-muted d-block mb-1">{prod.category}</span>
                      <h3 className="fw-extrabold text-dark mb-2" style={{ fontSize: '0.875rem' }}>{prod.name}</h3>
                      
                      {/* 5 Stars */}
                      <div className="d-flex align-items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} style={{ fill: i < prod.rating ? '#FFB800' : '#e5e7eb', color: i < prod.rating ? '#FFB800' : '#e5e7eb' }} />
                        ))}
                      </div>
                    </div>

                    <div>
                      {/* Dropdown & Price */}
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                        <div className="d-flex align-items-center justify-content-between border rounded px-2 py-1 fw-black text-secondary" 
                             style={{ width: '7rem', fontSize: '0.75rem', cursor: 'pointer', background: '#fff', borderColor: '#d1d5db' }}>
                          <span>{prod.weight}</span>
                          <ChevronDown size={14} className="text-secondary" />
                        </div>
                        <span className="fw-black" style={{ fontSize: '1rem', color: '#C42026' }}>Rs.{prod.price}</span>
                      </div>

                      <button className="add-cart-btn">Add to Cart</button>
                    </div>
                  </div>
                ) : (
                  <div className="d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <span className="text-xs fw-black text-muted d-block mb-1">{prod.category}</span>
                      <h3 className="fw-black text-dark mb-2 line-clamp-1 leading-snug" style={{ fontSize: '0.875rem' }}>{prod.name}</h3>
                      
                      {/* Weight & Rating */}
                      <div className="d-flex align-items-center gap-3 text-xs fw-black text-muted mb-3">
                        <span>{prod.weight}</span>
                        <span className="d-flex align-items-center gap-1 fw-black" style={{ color: '#FFB800' }}>
                          <Star size={13} style={{ fill: '#FFB800', color: '#FFB800' }} /> {prod.rating}
                        </span>
                      </div>
                    </div>

                    {/* Price + Action */}
                    <div className="d-flex align-items-center justify-content-between pt-2" style={{ borderTop: '1px solid rgba(249,250,251,0.5)' }}>
                      <span className="fw-black" style={{ fontSize: '1rem', color: '#C42026' }}>Rs.{prod.price}</span>

                      {prod.ctaType === 'qty' ? (
                        <div className="qty-pill">
                          <button><Minus size={12} strokeWidth={3} /></button>
                          <span>{prod.qty}</span>
                          <button><Plus size={12} strokeWidth={3} /></button>
                        </div>
                      ) : (
                        <button className="circle-plus-btn">
                          <Plus size={16} strokeWidth={3} />
                        </button>
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;