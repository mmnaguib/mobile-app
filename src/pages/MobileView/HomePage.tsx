import React from "react";
import HeroSection from "../../components/MobileView/HeroSection";
import FeaturesGrid from "../../components/MobileView/FeaturesGrid";
import HomeOffers from "../../components/MobileView/HomeOffers";
import HomeEvents from "../../components/MobileView/HomeEvents";

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <FeaturesGrid />
      <HomeEvents />
      <HomeOffers />
    </div>
  );
};

export default HomePage;
