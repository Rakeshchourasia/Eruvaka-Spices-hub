import React from "react";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import EmptyCart from "./EmptyCart";
import { useCart } from "../../hooks/useCart";

const CartContainer = () => {
  const { cartItems, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container py-5">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Your Cart</h2>
        <button 
          className="btn btn-outline-danger btn-sm"
          onClick={clearCart}
        >
          Clear Cart
        </button>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table mb-0 align-middle">
                  <thead className="bg-light">
                    <tr>
                      <th className="px-4 py-3 text-muted fw-semibold border-bottom-0 rounded-start">Product</th>
                      <th className="py-3 text-muted fw-semibold border-bottom-0">Price</th>
                      <th className="py-3 text-muted fw-semibold border-bottom-0">Quantity</th>
                      <th className="py-3 text-muted fw-semibold border-bottom-0">Subtotal</th>
                      <th className="px-4 py-3 border-bottom-0 rounded-end"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <CartItem 
                        key={item.product._id} 
                        item={item} 
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          <div className="d-flex justify-content-between">
            <Link to="/products" className="btn btn-outline-secondary px-4 py-2 fw-semibold rounded-3 d-inline-flex align-items-center gap-2">
              <i className="bi bi-arrow-left"></i> Continue Shopping
            </Link>
          </div>
        </div>
        
        <div className="col-lg-4">
          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default CartContainer;