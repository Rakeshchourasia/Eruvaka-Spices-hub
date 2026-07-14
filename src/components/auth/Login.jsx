import React from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';

// Adjust these paths based on your actual folder structure
import eduLogo from '../../assets/edulogo.png';
import farmerImg from '../../assets/farmer-img.png';
// Import your new background sketch here (ensure the extension matches, e.g., .jpg or .png)
import bgSketch from '../../assets/bg-sketch.png'; 

const Login = () => {
  return (
    <div className="container-fluid min-vh-100 p-0" style={{ backgroundColor: '#ffffff' }}>
      <div className="row g-0 h-100 min-vh-100">
        
        {/* =========================================
            LEFT COLUMN (Visuals - Hidden on Mobile)
            ========================================= */}
        <div className="col-12 col-md-6 d-none d-md-flex flex-column position-relative" 
             style={{ 
               borderRight: '1px solid #eaeaea',
               /* The linear-gradient acts as an 85% opaque white overlay on top of the image.
                 Adjust the '0.85' values up (e.g., 0.90) for less visibility, or down (e.g., 0.60) for more visibility.
               */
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
            RIGHT COLUMN (Login Form)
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

            {/* Login Form */}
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
              <div className="position-relative mb-2">
                <Lock className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="password" 
                  className="form-control py-2 shadow-sm" 
                  placeholder="Password" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              {/* Forget Password Link */}
              <div className="text-end mb-4">
                <Link to="/forgot-password" style={{ color: '#C42026', fontSize: '0.875rem', fontWeight: 'bold', textDecoration: 'none' }}>
                  Forget Password
                </Link>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn w-100 py-2 text-white fw-bold shadow-sm" 
                style={{ backgroundColor: '#2D7A42', borderRadius: '0.375rem' }}
              >
                Log in
              </button>

            </form>

            {/* Footer Link */}
            <div className="text-center mt-4 pt-2">
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Don't Have a Eruvaka Account? </span>
              <Link to="/register" className="text-decoration-none fw-bold" style={{ color: '#2D7A42', fontSize: '0.9rem' }}>
                Sign up for free
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;