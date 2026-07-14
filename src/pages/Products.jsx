import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import AllProducts from '../components/Productpage/AllProducts';
import WhyChooseUs from '../components/homepage/WhyChooseUs';

const Products = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-gray-50">
      <Navbar />
      
      {/* flex-grow pushes the Footer to the bottom if content is short */}
      <main className="flex-grow">
        <AllProducts />
      </main>
      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default Products;