import React from "react";
import HeroSection from "./components/HeroSection";
import LoaderSection from "./components/LoaderSection";
import ExpSection from "./components/ExpSection";
import FeaturedSection from "./components/FeaturedSection";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";

const App = () => {
  return (
    <>
      <SmoothScroll />
      <main>
        <HeroSection />
        <ExpSection />
        <FeaturedSection />
        <Footer />
      </main>
    </>
  );
};

export default App;
