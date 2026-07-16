import React, { useState } from "react";

const CouponBox = ({ onApplyCoupon }) => {
  const [coupon, setCoupon] = useState("");

  const handleApply = () => {
    if (!coupon.trim()) return;

    if (onApplyCoupon) {
      onApplyCoupon(coupon);
    }
    setCoupon("");
  };

  return (
    <div className="mb-4">

      <h6
        className="fw-bold mb-3"
        style={{
          color: "#2D7A42",
        }}
      >
        Apply Coupon
      </h6>

      <div className="input-group">

        <input
          type="text"
          className="form-control shadow-none"
          placeholder="Enter coupon code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          style={{
            borderRadius: "10px 0 0 10px",
            height: "48px",
          }}
        />

        <button
          className="btn text-white fw-semibold"
          onClick={handleApply}
          style={{
            background: "#2D7A42",
            borderRadius: "0 10px 10px 0",
            minWidth: "100px",
          }}
        >
          Apply
        </button>

      </div>

      <small className="text-muted mt-2 d-block">
        Try: <strong>SAVE10</strong> or <strong>WELCOME20</strong>
      </small>

    </div>
  );
};

export default CouponBox;