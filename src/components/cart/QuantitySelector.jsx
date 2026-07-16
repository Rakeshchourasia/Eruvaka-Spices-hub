import React from "react";
import { Minus, Plus } from "lucide-react";
import { useCart } from "../../hooks/useCart";

const QuantitySelector = ({ productId, quantity }) => {
  const { updateQuantity } = useCart();

  const decrease = () => {
    if (quantity > 1) {
      updateQuantity(productId, quantity - 1);
    }
  };

  const increase = () => {
    updateQuantity(productId, quantity + 1);
  };

  return (
    <div 
      className="d-inline-flex align-items-center bg-white rounded shadow-sm" 
      style={{ border: "1px solid #e9ecef", height: "36px" }}
    >
      <button 
        onClick={decrease} 
        className="btn border-0 d-flex align-items-center justify-content-center px-2 text-muted hover-success"
        disabled={quantity <= 1}
      >
        <Minus size={14} />
      </button>
      
      <span 
        className="fw-bold text-center px-2" 
        style={{ width: "30px", fontSize: "0.9rem" }}
      >
        {quantity}
      </span>
      
      <button 
        onClick={increase} 
        className="btn border-0 d-flex align-items-center justify-content-center px-2 text-success"
      >
        <Plus size={14} />
      </button>
    </div>
  );
};

export default QuantitySelector;