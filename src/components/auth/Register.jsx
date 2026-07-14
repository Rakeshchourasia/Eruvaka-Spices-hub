import React from 'react';
import { Link } from 'react-router-dom';
import { User, MapPin, Phone, Mail, Lock, ChevronDown } from 'lucide-react';

// Adjust these paths based on your actual folder structure
import eduLogo from '../../assets/edulogo.png';
import farmerImg from '../../assets/farmer-img.png'; 
// Import your background sketch here
import bgSketch from '../../assets/bg-sketch.png'; // Change to .jpg if your file is a JPEG

const Register = () => {
  return (
    <div className="container-fluid min-vh-100 p-0" style={{ backgroundColor: '#ffffff' }}>
      <div className="row g-0 h-100 min-vh-100">
        
        {/* =========================================
            LEFT COLUMN (Visuals - Hidden on small screens)
            ========================================= */}
        <div className="col-12 col-md-6 d-none d-md-flex flex-column position-relative" 
             style={{ 
               borderRight: '1px solid #eaeaea',
               /* Added the linear-gradient overlay to fade the background sketch */
               backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url(${bgSketch})`,
               backgroundSize: 'cover',
               backgroundPosition: 'center',
               backgroundRepeat: 'no-repeat'
             }}>
          
          {/* Logo */}
          <div className="position-absolute top-0 start-0 p-4 z-1">
            <img 
              src={eduLogo} 
              alt="Eruvaka Logo" 
              style={{ height: '5rem', width: 'auto', objectFit: 'contain' }} 
            />
          </div>

          {/* Farmer Illustration */}
          <div className="flex-grow-1 d-flex align-items-end justify-content-center pb-5 mt-5">
            <img 
              src={farmerImg} 
              alt="Farmer with Plough" 
              style={{ maxHeight: '70vh', width: 'auto', objectFit: 'contain', zIndex: 1 }} 
            />
          </div>
        </div>

        {/* =========================================
            RIGHT COLUMN (Form)
            ========================================= */}
        <div className="col-12 col-md-6 d-flex flex-column justify-content-center p-4 p-md-5 position-relative">
          
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="d-md-none text-center mb-4">
            <img src={eduLogo} alt="Eruvaka Logo" style={{ height: '4rem' }} />
          </div>

          <div className="mx-auto w-100" style={{ maxWidth: '450px' }}>
            
            {/* Header Text */}
            <h1 className="fw-bold mb-2" style={{ color: '#C42026', fontSize: '3rem', fontFamily: 'Impact, sans-serif', letterSpacing: '1px' }}>
              HI THERE!
            </h1>
            <p className="text-muted mb-4 pb-2" style={{ fontSize: '0.95rem' }}>
              Lorem ipsum dolor sit amet consectetur. Egestas mauris quis amet aenean sed.
            </p>

            {/* Registration Form */}
            <form>
              
              {/* User Name */}
              <div className="position-relative mb-3">
                <User className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="text" 
                  className="form-control py-2 shadow-sm" 
                  placeholder="User Name" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              {/* State Dropdown */}
              <div className="position-relative mb-3">
                <MapPin className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <select 
                  className="form-select py-2 shadow-sm text-secondary" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db', appearance: 'none' }}
                  defaultValue=""
                >
                  <option value="" disabled>State</option>
                  <option value="AP">Andhra Pradesh</option>
                  <option value="TS">Telangana</option>
                  <option value="KA">Karnataka</option>
                </select>
                <ChevronDown className="position-absolute top-50 translate-middle-y text-secondary" style={{ right: '1rem', width: '1.25rem', height: '1.25rem', pointerEvents: 'none' }} />
              </div>

              {/* Mobile Number */}
              <div className="position-relative mb-3">
                <Phone className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="tel" 
                  className="form-control py-2 shadow-sm" 
                  placeholder="Mobile Number" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              {/* Email */}
              <div className="position-relative mb-3">
                <Mail className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="email" 
                  className="form-control py-2 shadow-sm" 
                  placeholder="Email" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              {/* Password */}
              <div className="position-relative mb-4">
                <Lock className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="password" 
                  className="form-control py-2 shadow-sm" 
                  placeholder="Password" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn w-100 py-2 text-white fw-bold shadow-sm" 
                style={{ backgroundColor: '#2D7A42', borderRadius: '0.375rem' }}
              >
                Register
              </button>

            </form>

            {/* Footer Link */}
            <div className="text-center mt-4 pt-2">
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Already Have an Account? </span>
              <Link to="/login" className="text-decoration-none fw-bold" style={{ color: '#2D7A42', fontSize: '0.9rem' }}>
                Sign in here
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;