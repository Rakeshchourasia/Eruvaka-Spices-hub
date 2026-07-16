import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, MapPin, Phone, Mail, Lock, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { toast } from 'react-hot-toast';

import eduLogo from '../../assets/edulogo.png';
import farmerImg from '../../assets/farmer-img.png'; 
import bgSketch from '../../assets/bg-sketch.png'; 

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: '',
    state: '',
    mobile: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.userName || !formData.email || !formData.password || !formData.mobile) {
      toast.error("Please fill in all required fields");
      return;
    }
    setLoading(true);
    try {
      // Only send fields that backend validation accepts
      const { userName, email, password } = formData;
      await register({ userName, email, password });
      toast.success("Registration successful! Please login.");
      navigate('/login');
    } catch (error) {
      toast.error(typeof error === 'string' ? error : (error.message || "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100 p-0" style={{ backgroundColor: '#ffffff' }}>
      <div className="row g-0 h-100 min-vh-100">
        <div className="col-12 col-md-6 d-none d-md-flex flex-column position-relative" 
             style={{ 
               borderRight: '1px solid #eaeaea',
               backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url(${bgSketch})`,
               backgroundSize: 'cover',
               backgroundPosition: 'center',
               backgroundRepeat: 'no-repeat'
             }}>
          <div className="position-absolute top-0 start-0 p-4 z-1">
            <img src={eduLogo} alt="Eruvaka Logo" style={{ height: '5rem', width: 'auto', objectFit: 'contain' }} />
          </div>
          <div className="flex-grow-1 d-flex align-items-end justify-content-center pb-5 mt-5">
            <img src={farmerImg} alt="Farmer with Plough" style={{ maxHeight: '70vh', width: 'auto', objectFit: 'contain', zIndex: 1 }} />
          </div>
        </div>

        <div className="col-12 col-md-6 d-flex flex-column justify-content-center p-4 p-md-5 position-relative">
          <div className="d-md-none text-center mb-4">
            <img src={eduLogo} alt="Eruvaka Logo" style={{ height: '4rem' }} />
          </div>

          <div className="mx-auto w-100" style={{ maxWidth: '450px' }}>
            <h1 className="fw-bold mb-2" style={{ color: '#C42026', fontSize: '3rem', fontFamily: 'Impact, sans-serif', letterSpacing: '1px' }}>
              HI THERE!
            </h1>
            <p className="text-muted mb-4 pb-2" style={{ fontSize: '0.95rem' }}>
              Create an account to start shopping for fresh products.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="position-relative mb-3">
                <User className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="text" 
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  className="form-control py-2 shadow-sm" 
                  placeholder="Full Name" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              <div className="position-relative mb-3">
                <MapPin className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <select 
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="form-control py-2 shadow-sm text-secondary" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db', appearance: 'none' }}
                >
                  <option value="" disabled>State</option>
                  <option value="AP">Andhra Pradesh</option>
                  <option value="TS">Telangana</option>
                  <option value="KA">Karnataka</option>
                </select>
                <ChevronDown className="position-absolute top-50 translate-middle-y text-secondary" style={{ right: '1rem', width: '1.25rem', height: '1.25rem', pointerEvents: 'none' }} />
              </div>

              <div className="position-relative mb-3">
                <Phone className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="tel" 
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="form-control py-2 shadow-sm" 
                  placeholder="Mobile Number" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              <div className="position-relative mb-3">
                <Mail className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control py-2 shadow-sm" 
                  placeholder="Email" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              <div className="position-relative mb-4">
                <Lock className="position-absolute top-50 translate-middle-y text-secondary" style={{ left: '1rem', width: '1.25rem', height: '1.25rem' }} />
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control py-2 shadow-sm" 
                  placeholder="Password" 
                  style={{ paddingLeft: '2.75rem', borderColor: '#d1d5db' }}
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn w-100 py-2 text-white fw-bold shadow-sm" 
                style={{ backgroundColor: '#2D7A42', borderRadius: '0.375rem' }}
              >
                {loading ? "Registering..." : "Register"}
              </button>
            </form>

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