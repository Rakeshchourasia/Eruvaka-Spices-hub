import React from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WhyChooseUs from "../components/homepage/WhyChooseUs";

import CheckoutContainer from "../components/checkout/CheckoutContainer";

const Checkout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      {/* Navbar */}
      <Navbar />

      {/* Checkout */}
      <main className="flex-grow-1">
        <CheckoutContainer />
      </main>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default Checkout;