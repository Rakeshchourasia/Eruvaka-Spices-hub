import React from "react";
import { Trash2 } from "lucide-react";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "../../hooks/useCart";
import { getImageUrl } from "../../utils/getImageUrl";

const CartItem = ({ item }) => {
  const { removeFromCart } = useCart();
  const { product, quantity } = item;

  // Use newPrice from backend, fallback to oldPrice
  const displayPrice = product.newPrice ?? product.oldPrice ?? 0;

  const imageSrc = product.images && product.images.length > 0 
    ? getImageUrl(product.images[0])
    : 'https://via.placeholder.com/100';

  return (
    <tr>
      <td className="px-4 py-4">
        <div className="d-flex align-items-center gap-3">
          <div 
            className="bg-light rounded p-2 d-flex align-items-center justify-content-center"
            style={{ width: "80px", height: "80px" }}
          >
            <img 
              src={imageSrc} 
              alt={product.name}
              className="img-fluid rounded"
              style={{ maxHeight: "100%", objectFit: "contain" }}
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = 'https://via.placeholder.com/100';
              }}
            />
          </div>
          <div>
            <h6 className="fw-bold mb-1 text-dark">{product.name}</h6>
            <div className="text-muted small">
              <span className="me-2 text-capitalize">{product.category}</span>
              {product.grams && <span className="badge bg-secondary-subtle text-secondary fw-normal">{product.grams}g</span>}
            </div>
          </div>
        </div>
      </td>
      
      <td className="py-4">
        <span className="fw-semibold text-secondary">Rs.{displayPrice.toFixed(2)}</span>
      </td>
      
      <td className="py-4">
        <QuantitySelector productId={product._id} quantity={quantity} />
      </td>
      
      <td className="py-4">
        <span className="fw-bold" style={{ color: "#c1121f" }}>
          Rs.{(displayPrice * quantity).toFixed(2)}
        </span>
      </td>
      
      <td className="px-4 py-4 text-end">
        <button 
          className="btn btn-sm btn-light text-danger rounded-circle p-2"
          onClick={() => removeFromCart(product._id)}
          title="Remove Item"
        >
          <Trash2 size={18} />
        </button>
      </td>
    </tr>
  );
};

export default CartItem;