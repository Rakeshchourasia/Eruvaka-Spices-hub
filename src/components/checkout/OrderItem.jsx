import React from "react";
import { getImageUrl } from "../../utils/getImageUrl";

const OrderItem = ({ item }) => {
  const { product, quantity } = item;

  // Use newPrice from backend, fallback to oldPrice
  const displayPrice = product.newPrice ?? product.oldPrice ?? 0;

  const imageSrc = product.images && product.images.length > 0 
    ? getImageUrl(product.images[0])
    : 'https://via.placeholder.com/80';

  return (
    <div className="d-flex align-items-center mb-3">
      <div 
        className="bg-light rounded p-2 me-3 d-flex align-items-center justify-content-center"
        style={{ width: "60px", height: "60px" }}
      >
        <img 
          src={imageSrc} 
          alt={product.name}
          className="img-fluid rounded"
          style={{ maxHeight: "100%", objectFit: "contain" }}
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = 'https://via.placeholder.com/80';
          }}
        />
      </div>
      <div className="flex-grow-1">
        <h6 className="fw-bold mb-1 text-dark" style={{ fontSize: "0.95rem" }}>
          {product.name}
        </h6>
        <div className="text-muted small">
          <span className="me-2">Qty: {quantity}</span>
        </div>
      </div>
      <div className="fw-bold text-dark">
        Rs.{(displayPrice * quantity).toFixed(2)}
      </div>
    </div>
  );
};

export default OrderItem;