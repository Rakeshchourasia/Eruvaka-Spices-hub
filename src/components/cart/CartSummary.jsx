import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import CouponBox from "./CouponBox";

const CartSummary = ({
  subtotal,
  shipping,
  gst,
  discount,
  total,
}) => {

  const [couponDiscount, setCouponDiscount] = useState(0);

  const handleCoupon = (code) => {

    if (code.toUpperCase() === "SAVE10") {
      setCouponDiscount(10);
    } else if (code.toUpperCase() === "WELCOME20") {
      setCouponDiscount(20);
    } else {
      alert("Invalid Coupon");
      setCouponDiscount(0);
    }
  };

  const finalTotal = total - couponDiscount;

  return (
    <div
      className="bg-white rounded-4 shadow-sm p-4 sticky-top"
      style={{ top: "100px" }}
    >

      <h4
        className="fw-bold mb-4"
        style={{ color: "#2D7A42" }}
      >
        Order Summary
      </h4>

      <CouponBox
        onApplyCoupon={handleCoupon}
      />

      <hr />

      <div className="d-flex justify-content-between mb-3">
        <span>Subtotal</span>
        <strong>₹{subtotal.toFixed(2)}</strong>
      </div>

      <div className="d-flex justify-content-between mb-3">
        <span>GST (5%)</span>
        <strong>₹{gst.toFixed(2)}</strong>
      </div>

      <div className="d-flex justify-content-between mb-3">
        <span>Shipping</span>

        {shipping === 0 ? (
          <span className="text-success fw-bold">
            FREE
          </span>
        ) : (
          <strong>₹{shipping}</strong>
        )}
      </div>

      <div className="d-flex justify-content-between mb-3">
        <span>Discount</span>

        <span className="text-danger fw-bold">
          - ₹{discount.toFixed(2)}
        </span>
      </div>

      {couponDiscount > 0 && (
        <div className="d-flex justify-content-between mb-3">
          <span>Coupon</span>

          <span className="text-success fw-bold">
            - ₹{couponDiscount}
          </span>
        </div>
      )}

      <hr />

      <div className="d-flex justify-content-between mb-4">

        <h5 className="fw-bold">
          Total
        </h5>

        <h4
          className="fw-bold"
          style={{ color: "#C42026" }}
        >
          ₹{finalTotal.toFixed(2)}
        </h4>

      </div>

      <button
        className="btn text-white w-100 d-flex justify-content-center align-items-center gap-2"
        style={{
          background: "#2D7A42",
          height: "52px",
          borderRadius: "10px",
          fontWeight: "600",
        }}
      >
        Proceed to Checkout

        <ArrowRight size={18} />

      </button>

    </div>
  );
};

export default CartSummary;