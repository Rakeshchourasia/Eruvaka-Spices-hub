import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCheckout } from "../../hooks/useCheckout";
import { useCart } from "../../hooks/useCart";
import { toast } from "react-hot-toast";
import { addressService } from "../../services/address.service";

const PriceDetails = ({ subtotal, shipping, gst, discount, total }) => {
  const navigate = useNavigate();
  const { selectedAddress, paymentMethod, placeOrder, fetchAddresses } = useCheckout();
  const { cartItems, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!selectedAddress) {
      toast.error("Please provide or select a delivery address");
      return;
    }

    setIsProcessing(true);
    try {
      let finalAddressId = selectedAddress._id;
      
      // If it's a new address, save it first
      if (selectedAddress.isNew) {
        // Strip out email and isNew as backend Joi validation will reject them
        const { email, isNew, _id, ...addressPayload } = selectedAddress;
        
        // addressService.createAddress now returns the address object directly (unwrapped)
        const newAddress = await addressService.createAddress(addressPayload);
        finalAddressId = newAddress._id;
        fetchAddresses(); // Refresh addresses in background
      }

      // Map paymentMethod to backend enum: COD or ONLINE
      const mappedPaymentType = paymentMethod === "cod" ? "COD" : "ONLINE";

      const orderData = {
        items: cartItems.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.product.newPrice ?? item.product.oldPrice ?? 0
        })),
        address: finalAddressId,
        paymentType: mappedPaymentType,
        // Don't send totalAmount — backend calculates it from item prices
      };

      await placeOrder(orderData);
      clearCart();
      toast.success("Order placed successfully!");
      navigate("/order-success");
    } catch (error) {
      const message = typeof error === 'string' ? error : (error.message || "Failed to place order. Please try again.");
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <div className="border-top pt-3">
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Subtotal</span>
          <strong>₹{subtotal.toFixed(2)}</strong>
        </div>
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">GST (18%)</span>
          <strong>₹{gst.toFixed(2)}</strong>
        </div>
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Shipping</span>
          {shipping === 0 ? (
            <span className="fw-bold" style={{ color: "#2D7A42" }}>FREE</span>
          ) : (
            <strong>₹{shipping}</strong>
          )}
        </div>
        {discount > 0 && (
          <div className="d-flex justify-content-between mb-3">
            <span className="text-muted">Discount</span>
            <strong className="text-danger">- ₹{discount.toFixed(2)}</strong>
          </div>
        )}

        <hr />

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold">Grand Total</h5>
          <h4 className="fw-bold mb-0" style={{ color: "#C42026" }}>₹{total.toFixed(2)}</h4>
        </div>

        <button
          className="btn w-100 text-white fw-bold d-flex justify-content-center align-items-center gap-2"
          style={{ background: "#2D7A42", height: "55px", borderRadius: "12px", fontSize: "16px" }}
          onClick={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : "Place Order"}
          {!isProcessing && <ArrowRight size={20} />}
        </button>

        <small className="d-block text-center text-muted mt-3">
          Secure checkout with encrypted payment
        </small>
      </div>
    </>
  );
};

export default PriceDetails;