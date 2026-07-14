import React, { useState } from "react";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

const CartContainer = () => {
  // Dummy Data
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Desi Chilli Powder",
      category: "Organic",
      weight: "500 gm",
      price: 259,
      quantity: 1,
      image: "https://picsum.photos/100?1",
    },
    {
      id: 2,
      name: "Desi Ghee Powder",
      category: "Organic",
      weight: "1 Kg",
      price: 259,
      quantity: 1,
      image: "https://picsum.photos/100?2",
    },
    {
      id: 3,
      name: "Desi Chilli Powder",
      category: "Organic",
      weight: "500 gm",
      price: 259,
      quantity: 1,
      image: "https://picsum.photos/100?3",
    },
  ]);

  // Increase Quantity
  const increaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Delete Item
  const removeItem = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  // Calculations
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 1000 ? 0 : 50;

  const gst = subtotal * 0.05;

  const discount = subtotal > 1000 ? 100 : 0;

  const total = subtotal + gst + shipping - discount;

  return (
    <div className="container py-5">

      {/* Heading */}

      <div className="mb-4">

        <h2
          className="fw-bold text-uppercase"
          style={{ color: "#2D7A42" }}
        >
          Shopping Cart
        </h2>

        <p className="text-muted">
          {cartItems.length} Items
        </p>

      </div>

      {/* Layout */}

      <div className="row g-4">

        {/* Left */}

        <div className="col-lg-8">

          <div className="bg-white rounded-4 shadow-sm p-4">

            {cartItems.length === 0 ? (

              <div className="text-center py-5">

                <h4>Your Cart is Empty</h4>

              </div>

            ) : (

              cartItems.map((item) => (

                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={increaseQty}
                  onDecrease={decreaseQty}
                  onDelete={removeItem}
                />

              ))

            )}

          </div>

        </div>

        {/* Right */}

        <div className="col-lg-4">

          <CartSummary
            subtotal={subtotal}
            shipping={shipping}
            gst={gst}
            discount={discount}
            total={total}
          />

        </div>

      </div>

    </div>
  );
};

export default CartContainer;