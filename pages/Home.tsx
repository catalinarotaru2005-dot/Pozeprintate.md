
import React from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import HowItWorks from '../components/HowItWorks';
import Products from '../components/Products';
import Gallery from '../components/Gallery';
import PriceCalculator from '../components/PriceCalculator';
import WhyUs from '../components/WhyUs';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <Hero />
      <TrustBar />
      <HowItWorks />
      <Products />
      <Gallery />
      <PriceCalculator />
      <WhyUs />
    </div>
  );
};

export default Home;
