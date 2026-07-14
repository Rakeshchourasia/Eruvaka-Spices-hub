import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import AboutUsSection from '../components/aboutpage/AboutUsSection';
import OurExperts from '../components/aboutpage/OurExperts';
import WhyChooseUs from '../components/homepage/WhyChooseUs';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        <AboutUsSection />
        <OurExperts/>
        <WhyChooseUs />
      </main>

      <Footer />
    </div>
  );
};

export default About;