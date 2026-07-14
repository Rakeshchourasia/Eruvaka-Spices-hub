import React from 'react';
import Navbar from '../components/common/Navbar';
import Hero from '../components/homepage/Hero';
import TopCategories from '../components/homepage/TopCategories';
import SuperDeals from '../components/homepage/SuperDeals';
import FeaturedProducts from '../components/homepage/FeaturedProducts';
import NewArrivals from '../components/homepage/NewArrivals';
import WhyChooseUs from '../components/homepage/WhyChooseUs';
import Footer from '../components/common/Footer';

const Home = () => {
  return (
    <div className="min-vh-100 d-flex flex-column" style={{ fontFamily: 'sans-serif' }}>
      
      {/* 1. Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Top Categories */}
      <TopCategories />

      {/* 4. Super Deals Section */}
      <SuperDeals />

      {/* 5. Featured Products */}
      <FeaturedProducts />

      {/* 6. New Arrivals Section */}
      <NewArrivals />

      {/* 7. Why Choose Us Section */}
      <WhyChooseUs />

      {/* 8. Footer */}
      <Footer />

      {/* Main content area */}
      <main className="flex-grow-1">
      </main>

    </div>
  );
};

export default Home;