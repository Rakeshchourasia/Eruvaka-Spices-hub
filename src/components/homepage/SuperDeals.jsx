import React from 'react';
import { useNavigate } from 'react-router-dom';

import plateSpicesImg from '../../assets/plate-spices.png';
import bottomSpoonsImg from '../../assets/bottom-spoons.png';
import pickleJarsImg from '../../assets/pickle-jars.png';
import sweetsPlatterImg from '../../assets/sweets-platter.png';

const SuperDeals = () => {
  const navigate = useNavigate();
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        background: '#F8F9FA',
        padding: '48px 32px',
        fontFamily: 'sans-serif',
        overflow: 'hidden',
        userSelect: 'none',
        boxSizing: 'border-box',
      }}
    >

      {/* Giant Watermark */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%',
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontSize: 'clamp(5rem, 14vw, 14rem)',
            fontWeight: 900,
            color: 'rgba(190,190,190,0.28)',
            letterSpacing: '-2px',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            marginTop: '-8px',
          }}
        >
          DISCOUNTS
        </span>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Section heading */}
        <div style={{ marginBottom: '24px', paddingLeft: '4px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '-0.5px',
              margin: 0,
            }}
          >
            <span style={{ color: '#C42026' }}>SUPER</span>{' '}
            <span style={{ color: '#2D7A42' }}>DEALS</span>
          </h2>
        </div>

        {/* Grid — Bootstrap row for responsiveness */}
        <div className="row g-4 align-items-stretch">

          {/* ── CARD 1: Main Cash Back ── */}
          <div className="col-12 col-lg-7">
            <div
              style={{
                background: '#D5EEDB',
                borderRadius: '24px',
                padding: '40px 36px 0 36px',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '460px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                height: '100%',
              }}
            >
              {/* Text content */}
              <div style={{ position: 'relative', zIndex: 20, maxWidth: '280px' }}>
                {/* Tagline */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <div style={{ width: '28px', height: '1.5px', background: '#333' }} />
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#333', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Flat Sale <span style={{ color: '#2D7A42', fontWeight: 900 }}>25%</span>
                  </span>
                </div>

                {/* Main title */}
                <h3
                  style={{
                    fontSize: 'clamp(3rem, 6vw, 5rem)',
                    fontWeight: 900,
                    color: '#111',
                    textTransform: 'uppercase',
                    letterSpacing: '-1px',
                    lineHeight: 1,
                    margin: '0 0 14px 0',
                  }}
                >
                  CASH<br />BACK
                </h3>

                {/* Subtitle */}
                <p style={{ fontSize: '14px', color: '#333', fontWeight: 600, margin: '0 0 24px 0' }}>
                  Offer Starts from{' '}
                  <span style={{ color: '#2D7A42', fontWeight: 900 }}>Rs.499.99</span>
                </p>

                {/* Button */}
                <button
                  onClick={() => navigate('/products')}
                  style={{
                    background: '#2D7A42',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '14px',
                    padding: '12px 32px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 3px 12px rgba(45,122,66,0.3)',
                  }}
                >
                  Shop Now
                </button>
              </div>

              {/* Bottom-left spoons */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '-20px',
                  width: '52%',
                  zIndex: 10,
                  pointerEvents: 'none',
                }}
              >
                <img
                  src={bottomSpoonsImg}
                  alt="Spice Spoons"
                  style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
                />
              </div>

              {/* Red brush-stroke splash */}
              <svg
                style={{
                  position: 'absolute',
                  right: '60px',
                  top: '50%',
                  transform: 'translateY(-55%)',
                  width: '200px',
                  height: '280px',
                  zIndex: 5,
                  pointerEvents: 'none',
                }}
                viewBox="0 0 200 280"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse cx="100" cy="140" rx="75" ry="120" fill="#8B1A1A" opacity="0.82" transform="rotate(-15 100 140)" />
                <ellipse cx="115" cy="100" rx="55" ry="80" fill="#A01E1E" opacity="0.7" transform="rotate(-10 115 100)" />
                <ellipse cx="85" cy="190" rx="50" ry="60" fill="#7A1515" opacity="0.6" transform="rotate(-20 85 190)" />
              </svg>

              {/* Wooden plate with spoons */}
              <div
                style={{
                  position: 'absolute',
                  right: '-30px',
                  bottom: '-10px',
                  top: '10px',
                  width: '58%',
                  zIndex: 15,
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                }}
              >
                <img
                  src={plateSpicesImg}
                  alt="Spices on Wooden Plate"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.2))',
                  }}
                />
              </div>

            </div>
          </div>


          {/* ── RIGHT COLUMN ── */}
          <div className="col-12 col-lg-5">
            <div className="d-flex flex-column gap-4 h-100">

              {/* CARD 2: Amma Pickles */}
              <div
                style={{
                  background: '#FDE3E5',
                  borderRadius: '24px',
                  padding: '28px 28px 0 28px',
                  position: 'relative',
                  overflow: 'hidden',
                  flex: 1,
                  minHeight: '210px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                }}
              >
                <div style={{ position: 'relative', zIndex: 20, maxWidth: '58%' }}>
                  <h3
                    style={{
                      fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                      fontWeight: 900,
                      color: '#111',
                      textTransform: 'uppercase',
                      letterSpacing: '-0.5px',
                      lineHeight: 1.1,
                      margin: '0 0 8px 0',
                    }}
                  >
                    AMMA PICKLES
                  </h3>
                  <p style={{ fontSize: '13px', color: '#444', fontWeight: 500, margin: '0 0 18px 0' }}>
                    Offer Starts from{' '}
                    <span style={{ color: '#C42026', fontWeight: 900 }}>Rs.499.99</span>
                  </p>
                  <button
                    style={{
                      background: '#B72322',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: '13px',
                      padding: '10px 26px',
                      borderRadius: '999px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Shop Now
                  </button>
                </div>

                {/* Pickle jars */}
                <div
                  style={{
                    position: 'absolute',
                    right: '-10px',
                    bottom: '-10px',
                    top: '10px',
                    width: '48%',
                    zIndex: 10,
                    pointerEvents: 'none',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-end',
                  }}
                >
                  <img
                    src={pickleJarsImg}
                    alt="Amma Pickle Jars"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'bottom right',
                      filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))',
                    }}
                  />
                </div>
              </div>


              {/* CARD 3: Fresh Sweets */}
              <div
                style={{
                  background: '#FEECD1',
                  borderRadius: '24px',
                  padding: '28px 28px 0 28px',
                  position: 'relative',
                  overflow: 'hidden',
                  flex: 1,
                  minHeight: '210px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                }}
              >
                <div style={{ position: 'relative', zIndex: 20, maxWidth: '55%' }}>
                  <h3
                    style={{
                      fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                      fontWeight: 900,
                      color: '#111',
                      textTransform: 'uppercase',
                      letterSpacing: '-0.5px',
                      lineHeight: 1.1,
                      margin: '0 0 10px 0',
                    }}
                  >
                    FRESH SWEETS
                  </h3>
                  <div style={{ marginBottom: '18px', lineHeight: 1 }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#555', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                      UpTo
                    </span>
                    <span style={{ fontSize: '2rem', fontWeight: 900, color: '#111', letterSpacing: '-1px' }}>
                      20%{' '}
                      <span style={{ fontSize: '1rem', fontWeight: 700 }}>Off</span>
                    </span>
                  </div>
                  <button
                    style={{
                      background: '#fff',
                      color: '#111',
                      fontWeight: 800,
                      fontSize: '13px',
                      padding: '10px 26px',
                      borderRadius: '999px',
                      border: '1px solid #ddd',
                      cursor: 'pointer',
                    }}
                  >
                    Shop Now
                  </button>
                </div>

                {/* Sweets platter */}
                <div
                  style={{
                    position: 'absolute',
                    right: '-10px',
                    bottom: '-10px',
                    top: '10px',
                    width: '48%',
                    zIndex: 10,
                    pointerEvents: 'none',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-end',
                  }}
                >
                  <img
                    src={sweetsPlatterImg}
                    alt="Delicious Indian Sweets"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'bottom right',
                      filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))',
                    }}
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuperDeals;