import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const OrderSuccess = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />
      <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <div className="text-center p-5 bg-white rounded-4 shadow-sm" style={{ maxWidth: '500px' }}>
          <CheckCircle size={80} color="#2D7A42" className="mb-4 mx-auto" />
          <h2 className="fw-bold mb-3" style={{ color: "#2D7A42" }}>Order Placed Successfully!</h2>
          <p className="text-muted mb-4">
            Thank you for your purchase. Your order has been placed and is being processed. 
            You will receive an email confirmation shortly.
          </p>
          <Link to="/products" className="btn text-white fw-bold px-4 py-2" style={{ backgroundColor: "#2b7a3b", borderRadius: "8px" }}>
            Continue Shopping
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderSuccess;
