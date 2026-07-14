import React from "react";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center py-5"
      style={{ minHeight: "450px" }}
    >
      <div
        className="rounded-circle d-flex justify-content-center align-items-center mb-4"
        style={{
          width: "120px",
          height: "120px",
          background: "#eef9f0",
        }}
      >
        <ShoppingCart size={60} color="#2D7A42" />
      </div>

      <h3 className="fw-bold mb-3">
        Your Cart is Empty
      </h3>

      <p
        className="text-muted mb-4"
        style={{ maxWidth: "450px" }}
      >
        Looks like you haven't added any products yet.
        Explore our products and start shopping.
      </p>

      <button
        className="btn text-white px-4 py-2"
        style={{
          background: "#2D7A42",
          borderRadius: "10px",
        }}
        onClick={() => navigate("/products")}
      >
        Continue Shopping
      </button>
    </div>
  );
};

export default EmptyCart;