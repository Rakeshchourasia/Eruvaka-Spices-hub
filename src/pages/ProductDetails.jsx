import React from "react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WhyChooseUs from "../components/homepage/WhyChooseUs";

import ProductDetailCard from "../components/Productpage/ProductDetailCard";

const ProductDetails = () => {
  return (
    <div className="flex flex-col min-h-screen bg-light">

      <Navbar />

      <main className="flex-grow">
        <ProductDetailCard />
      </main>

      <WhyChooseUs />

      <Footer />

    </div>
  );
};

export default ProductDetails;