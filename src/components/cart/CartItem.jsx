import React from "react";
import { Trash2 } from "lucide-react";
import QuantitySelector from "./QuantitySelector";

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onDelete,
}) => {
  return (
    <div
      className="border rounded-4 p-3 mb-3"
      style={{
        background: "#fff",
        borderColor: "#e9ecef",
      }}
    >
      <div className="row align-items-center">

        {/* Product Image */}

        <div className="col-md-2 text-center">

          <img
            src={item.image}
            alt={item.name}
            className="img-fluid rounded-3"
            style={{
              width: 90,
              height: 90,
              objectFit: "contain",
              background: "#eef9f0",
              padding: 10,
            }}
          />

        </div>

        {/* Product Info */}

        <div className="col-md-6">

          <h6
            className="fw-bold mb-2"
            style={{
              color: "#1f2937",
            }}
          >
            {item.name}
          </h6>

          <div
            className="text-muted mb-1"
            style={{
              fontSize: 14,
            }}
          >
            Category :
            <span className="ms-1 fw-semibold">
              {item.category}
            </span>
          </div>

          <div
            className="text-muted mb-3"
            style={{
              fontSize: 14,
            }}
          >
            Weight :
            <span className="ms-1 fw-semibold">
              {item.weight}
            </span>
          </div>

          <QuantitySelector
            quantity={item.quantity}
            increase={() => onIncrease(item.id)}
            decrease={() => onDecrease(item.id)}
          />

        </div>

        {/* Price */}

        <div className="col-md-3 text-end">

          <h5
            className="fw-bold"
            style={{
              color: "#C42026",
            }}
          >
            ₹{(item.price * item.quantity).toFixed(2)}
          </h5>

          <small className="text-muted">
            ₹{item.price} each
          </small>

        </div>

        {/* Delete */}

        <div className="col-md-1 text-end">

          <button
            className="btn btn-light rounded-circle"
            onClick={() => onDelete(item.id)}
          >
            <Trash2
              size={18}
              color="#dc3545"
            />
          </button>

        </div>

      </div>
    </div>
  );
};

export default CartItem;