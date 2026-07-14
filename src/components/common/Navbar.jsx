import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Search, 
  Phone, 
  ShoppingBag, 
  LogIn, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import eduLogo from '../../assets/edulogo.png';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

return (
    <header 
      className="navbar-eruvaka bg-white" 
      style={{ position: 'sticky', top: 0, zIndex: 1050, borderBottom: '1px solid #f3f4f6' }}
    >
      <div className="mw-7xl mx-auto px-3 py-3">
        
        {/* Main Flex Container */}
        <div className="d-flex align-items-center justify-content-between gap-3">
          
          {/* Logo */}
          <div className="flex-shrink-0 me-2 me-md-5 d-flex align-items-center">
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

          {/* =========================================
              DESKTOP VIEW (Hidden on Mobile)
              ========================================= */}
          <div className="d-none d-md-flex flex-column flex-grow-1">
            
            {/* Top Row: Search & Contact */}
            <div className="d-flex justify-content-between align-items-center w-100 pb-3" style={{ borderBottom: '1px solid #f3f4f6' }}>
              
              {/* Invisible spacer to perfectly center the search bar */}
              <div style={{ flex: 1 }}></div>

              {/* Centered Search Bar */}
              <div className="d-flex justify-content-center" style={{ flex: 2 }}>
                <div className="navbar-search-bar w-100" style={{ maxWidth: '600px' }}>
                  <div className="ps-3 pe-2">
                    <Search className="text-secondary" style={{ height: '1.25rem', width: '1.25rem' }} />
                  </div>
                  <input type="text" placeholder="Search in Products" className="w-100" />
                  <button className="navbar-search-btn">Search</button>
                </div>
              </div>

              {/* Contact Info (Aligned Right) */}
              <div className="d-flex align-items-center justify-content-end gap-2" style={{ flex: 1 }}>
                <div className="rounded-circle d-flex align-items-center justify-content-center" 
                     style={{ background: '#2D7A42', padding: '0.5rem', width: '2rem', height: '2rem' }}>
                  <Phone style={{ height: '1rem', width: '1rem', color: '#fff', fill: '#fff' }} />
                </div>
                <div className="d-flex flex-column text-start">
                  <span className="text-xxs text-muted fw-medium">Get in Touch</span>
                  <span className="fw-black" style={{ fontSize: '0.875rem', color: '#C42026' }}>+91 90001 92200</span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Navigation & User Actions */}
            <div className="d-flex align-items-center w-100 pt-3">
              
              {/* Navigation Links (Centered using mx-auto) */}
              <nav className="d-flex align-items-center gap-4 mx-auto">
                <NavLink to="/" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''}`}>Home</NavLink>
                <NavLink to="/about" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''}`}>About</NavLink>
                <NavLink to="/products" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''}`}>
                  Products <ChevronDown style={{ height: '1rem', width: '1rem', marginLeft: '0.25rem', color: '#6b7280' }} />
                </NavLink>
                <NavLink to="/blogs" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''}`}>Blogs</NavLink>
                <NavLink to="/contact" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''}`}>Contact Us</NavLink>
              </nav>

              {/* Cart & Login (Pushed right using ms-auto) */}
              <div className="d-flex align-items-center gap-4 ms-auto">
                
                {/* Cart Icon */}
                <div className="position-relative" style={{ cursor: 'pointer' }}>
                  <ShoppingBag style={{ height: '1.5rem', width: '1.5rem', color: '#1f2937', strokeWidth: 1.5 }} />
                  <span className="cart-badge">2</span>
                </div>

                {/* Login Button */}
                <NavLink to="/login" className="d-flex align-items-center text-decoration-none" style={{ cursor: 'pointer' }}>
                  <LogIn style={{ height: '1.5rem', width: '1.5rem', color: '#4b5563', marginRight: '0.5rem', strokeWidth: 1.5 }} />
                  <span className="fw-semibold nav-link-eruvaka" style={{ lineHeight: 1, fontSize: '0.875rem' }}>
                    Login
                  </span>
                </NavLink>

              </div>
            </div>
          </div>

          {/* =========================================
              MOBILE VIEW: Right Actions
              ========================================= */}
          <div className="d-flex d-md-none align-items-center gap-3">
            
            {/* Mobile Cart */}
            <div className="position-relative" style={{ cursor: 'pointer' }}>
              <ShoppingBag style={{ height: '1.5rem', width: '1.5rem', color: '#1f2937', strokeWidth: 1.5 }} />
              <span className="cart-badge">2</span>
            </div>
            
            {/* Hamburger */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ background: 'none', border: 'none', color: '#1f2937', padding: '0.25rem', cursor: 'pointer' }}
            >
              {isMobileMenuOpen 
                ? <X style={{ height: '1.75rem', width: '1.75rem' }} /> 
                : <Menu style={{ height: '1.75rem', width: '1.75rem' }} />}
            </button>
          </div>

        </div>

        {/* =========================================
            MOBILE MENU DROPDOWN
            ========================================= */}
        {isMobileMenuOpen && (
          <div className="mobile-menu pt-3">
            
            {/* Mobile Search */}
            <div className="navbar-search-bar mb-3">
              <div className="ps-2 pe-2">
                <Search className="text-secondary" style={{ height: '1.25rem', width: '1.25rem' }} />
              </div>
              <input type="text" placeholder="Search products..." className="w-100" />
              <button className="navbar-search-btn" style={{ paddingLeft: '1.25rem', paddingRight: '1.25rem' }}>Search</button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="d-flex flex-column gap-3 px-2">
              <NavLink to="/" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''} fw-bold`} style={{ fontSize: '1rem' }}>Home</NavLink>
              <NavLink to="/about" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''} fw-bold`} style={{ fontSize: '1rem' }}>About</NavLink>
              <NavLink to="/products" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''} fw-bold`} style={{ fontSize: '1rem' }}>
                Products <ChevronDown style={{ height: '1.25rem', width: '1.25rem', color: '#6b7280' }} />
              </NavLink>
              <NavLink to="/blogs" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''} fw-bold`} style={{ fontSize: '1rem' }}>Blogs</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `nav-link-eruvaka ${isActive ? 'active-link' : ''} fw-bold`} style={{ fontSize: '1rem' }}>Contact Us</NavLink>
            </nav>

            <hr style={{ borderColor: '#f3f4f6', margin: '1rem 0' }} />

            {/* Mobile Login & Contact */}
            <div className="d-flex flex-column gap-3 px-2 pb-2">
              
              {/* Login Button */}
              <NavLink to="/login" className="d-flex align-items-center text-decoration-none">
                <div className="rounded-circle me-3 d-flex align-items-center justify-content-center"
                     style={{ background: '#f3f4f6', padding: '0.5rem', width: '2.25rem', height: '2.25rem' }}>
                  <LogIn style={{ height: '1.25rem', width: '1.25rem', color: '#4b5563', strokeWidth: 1.5 }} />
                </div>
                <span className="fw-semibold" style={{ fontSize: '0.875rem', color: '#1f2937' }}>
                  Login
                </span>
              </NavLink>

              {/* Contact Info */}
              <div className="d-flex align-items-center gap-3 pt-2">
                <div className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                     style={{ background: '#2D7A42', padding: '0.625rem', width: '2.25rem', height: '2.25rem' }}>
                  <Phone style={{ height: '1rem', width: '1rem', color: '#fff', fill: '#fff' }} />
                </div>
                <div className="d-flex flex-column">
                  <span className="text-xs text-muted fw-medium">Get in Touch</span>
                  <span className="fw-black" style={{ fontSize: '0.875rem', color: '#C42026' }}>+91 90001 92200</span>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;