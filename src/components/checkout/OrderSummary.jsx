import React from "react";
import OrderItem from "./OrderItem";
import PriceDetails from "./PriceDetails";
import { useCart } from "../../hooks/useCart";

const OrderSummary = () => {
  const { cartItems, subtotal, gst, shipping, total } = useCart();
  const discount = 0; // Setup dynamic discount if needed later

  const finalTotal = total - discount;

  return (
    <div className="bg-white rounded-4 shadow-sm p-4 sticky-top" style={{ top: "100px" }}>
      <h4 className="fw-bold mb-4" style={{ color: "#2D7A42" }}>Order Summary</h4>

      <div className="mb-4">
        {cartItems.map((item) => (
          <OrderItem key={item.product._id} item={item} />
        ))}
        {cartItems.length === 0 && <p className="text-muted">Your cart is empty.</p>}
      </div>

      <PriceDetails
        subtotal={subtotal}
        shipping={shipping}
        gst={gst}
        discount={discount}
        total={finalTotal}
      />
    </div>
  );
};

export default OrderSummary;