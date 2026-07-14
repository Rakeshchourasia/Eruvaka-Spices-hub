import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Search,
  Phone,
  ShoppingBag,
  LogIn,
  Menu,
  X,
} from 'lucide-react';
import eduLogo from '../../assets/edulogo.png';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className="navbar-eruvaka bg-white"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1050,
        borderBottom: '1px solid #f3f4f6',
      }}
    >
      <div
        className="mw-7xl mx-auto px-3 py-3 container-fluid"
        style={{ maxWidth: '1440px' }}
      >
        <div className="d-flex align-items-center justify-content-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0 d-flex align-items-center">
            <img
              src={eduLogo}
              alt="Eruvaka Logo"
              style={{ height: '4rem', width: 'auto', objectFit: 'contain' }}
              className="d-md-none"
            />
            <img
              src={eduLogo}
              alt="Eruvaka Logo"
              style={{ height: '6rem', width: 'auto', objectFit: 'contain' }}
              className="d-none d-md-block"
            />
          </div>

          {/* Desktop */}
          <div className="d-none d-md-flex flex-column flex-grow-1">
            {/* Top Row */}
            <div
              className="d-flex align-items-center w-100 pb-3"
              style={{ borderBottom: '1px solid #f3f4f6' }}
            >
              <div style={{ flex: 1 }}></div>

              <div
                className="d-flex justify-content-center px-4"
                style={{ flex: 2 }}
              >
                <div
                  className="navbar-search-bar d-flex align-items-center w-100"
                  style={{
                    maxWidth: '600px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '50px',
                    overflow: 'hidden',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  <div className="ps-3 pe-2 d-flex align-items-center">
                    <Search
                      className="text-secondary"
                      style={{ height: '1.25rem', width: '1.25rem' }}
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Search in Products"
                    className="w-100 border-0 bg-transparent py-2 px-1"
                    style={{ outline: 'none', boxShadow: 'none' }}
                  />

                  <button
                    className="navbar-search-btn text-white px-4 py-2 h-100 m-0"
                    style={{
                      background: '#2D7A42',
                      border: 'none',
                      fontWeight: '600',
                    }}
                  >
                    Search
                  </button>
                </div>
              </div>

              <div
                className="d-flex align-items-center justify-content-end gap-3"
                style={{ flex: 1 }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    background: '#2D7A42',
                    padding: '0.6rem',
                    width: '2.5rem',
                    height: '2.5rem',
                  }}
                >
                  <Phone
                    style={{
                      height: '1.2rem',
                      width: '1.2rem',
                      color: '#fff',
                      fill: '#fff',
                    }}
                  />
                </div>

                <div className="d-flex flex-column text-start flex-shrink-0">
                  <span
                    className="text-muted fw-medium"
                    style={{ fontSize: '0.75rem' }}
                  >
                    Get in Touch
                  </span>
                  <span
                    className="fw-bold"
                    style={{
                      fontSize: '1rem',
                      color: '#C42026',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    +91 90001 92200
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="d-flex align-items-center w-100 pt-3">
              <div style={{ flex: 1 }}></div>

              <div className="d-flex justify-content-center" style={{ flex: 2 }}>
                <nav className="d-flex align-items-center justify-content-center gap-4">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `nav-link-eruvaka text-decoration-none fw-medium text-dark ${
                        isActive ? 'active-link' : ''
                      }`
                    }
                  >
                    Home
                  </NavLink>

                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      `nav-link-eruvaka text-decoration-none fw-medium text-dark ${
                        isActive ? 'active-link' : ''
                      }`
                    }
                  >
                    About
                  </NavLink>

                  <NavLink
                    to="/products"
                    className={({ isActive }) =>
                      `nav-link-eruvaka text-decoration-none fw-medium text-dark ${
                        isActive ? 'active-link' : ''
                      }`
                    }
                  >
                    Products
                  </NavLink>

                  <NavLink
                    to="/my-orders"
                    className={({ isActive }) =>
                      `nav-link-eruvaka text-decoration-none fw-medium text-dark ${
                        isActive ? 'active-link' : ''
                      }`
                    }
                  >
                    My Orders
                  </NavLink>

                  <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                      `nav-link-eruvaka text-decoration-none fw-medium text-dark ${
                        isActive ? 'active-link' : ''
                      }`
                    }
                  >
                    Contact Us
                  </NavLink>
                </nav>
              </div>

              {/* Right Side */}
              <div
                className="d-flex align-items-center justify-content-end gap-4"
                style={{ flex: 1 }}
              >
                {/* CART */}
                <NavLink
                  to="/cart"
                  className="position-relative d-flex align-items-center text-decoration-none"
                >
                  <ShoppingBag
                    style={{
                      height: '1.5rem',
                      width: '1.5rem',
                      color: '#1f2937',
                      strokeWidth: 1.5,
                    }}
                  />

                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: '0.65rem' }}
                  >
                    2
                  </span>
                </NavLink>

                {/* Login */}
                <NavLink
                  to="/login"
                  className="d-flex align-items-center text-decoration-none"
                >
                  <LogIn
                    style={{
                      height: '1.5rem',
                      width: '1.5rem',
                      color: '#4b5563',
                      marginRight: '0.5rem',
                    }}
                  />

                  <span className="fw-semibold text-dark nav-link-eruvaka">
                    Login
                  </span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div className="d-flex d-md-none align-items-center gap-3">
            {/* Mobile Cart */}
            <NavLink
              to="/cart"
              className="position-relative d-flex align-items-center text-decoration-none"
            >
              <ShoppingBag
                style={{
                  height: '1.5rem',
                  width: '1.5rem',
                  color: '#1f2937',
                  strokeWidth: 1.5,
                }}
              />

              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: '0.65rem' }}
              >
                2
              </span>
            </NavLink>

            {/* Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {isMobileMenuOpen ? (
                <X style={{ height: '1.75rem', width: '1.75rem' }} />
              ) : (
                <Menu style={{ height: '1.75rem', width: '1.75rem' }} />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-menu pt-3">
            {/* Mobile Menu Content */}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;