import React from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WhyChooseUs from "../components/homepage/WhyChooseUs";

import CartContainer from "../components/cart/CartContainer";

const Cart = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />

      <main className="flex-grow-1">
        <CartContainer />
      </main>

      <WhyChooseUs />

      <Footer />
    </div>
  );
};

export default Cart;