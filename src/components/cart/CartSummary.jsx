import React from "react";
import { Link, useNavigate } from "react-router-dom";
import CouponBox from "./CouponBox";
import { useCart } from "../../hooks/useCart";

const CartSummary = () => {
  const { subtotal, gst, shipping, total, itemCount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="card shadow-sm border-0 rounded-4">
      <div className="card-body p-4">
        <h5 className="fw-bold mb-4 pb-3 border-bottom">Order Summary</h5>
        
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Items ({itemCount})</span>
          <span className="fw-semibold">Rs.{subtotal.toFixed(2)}</span>
        </div>
        
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">GST (18%)</span>
          <span className="fw-semibold">Rs.{gst.toFixed(2)}</span>
        </div>
        
        <div className="d-flex justify-content-between mb-4 pb-4 border-bottom">
          <span className="text-muted">Shipping</span>
          {shipping === 0 ? (
            <span className="text-success fw-semibold">Free</span>
          ) : (
            <span className="fw-semibold">Rs.{shipping.toFixed(2)}</span>
          )}
        </div>
        
        <div className="d-flex justify-content-between mb-4">
          <span className="fw-bold fs-5">Total</span>
          <span className="fw-bold fs-5" style={{ color: "#c1121f" }}>
            Rs.{total.toFixed(2)}
          </span>
        </div>
        
        <CouponBox />
        
        <button 
          className="btn w-100 py-3 mt-4 fw-bold text-white shadow-sm"
          style={{ backgroundColor: "#2b7a3b", borderRadius: "8px" }}
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartSummary;