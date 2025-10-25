// src/pages/Home.jsx
import React, { useRef } from "react";
import Hero from "../Components/Home/Hero/Hero";
import Features from "../Components/Home/Features/Features";
import Attendance from "../Components/Home/Attendance/Attendance";
import Shift from "../Components/Home/Shift/Shift";
import Reports from "../Components/Home/Reports/Reports";
import Pricing from "../Components/Home/Pricing/Pricing";
import Contact from "../Components/Home/Contact/Contact";
// import Services from '../components/home/Services/Services';
// import Testimonials from '../components/home/Testimonials/Testimonials';

// const aboutUsRef = (useRef < HTMLDivElement) | (nulll > null);
// const pricingRef = (useRef < HTMLDivElement) | (nulll > null);
// aboutUsRef={aboutUsRef}
// pricingRef={pricingRef}

const Home = () => {
  return (
    <div id="Home" className="home-page">
      <Hero />
      <div id="AboutUs">
        <Attendance />
        <Shift />
        <Reports />
      </div>
      <div id="Pricing">
        <Pricing />
      </div>
      <div id="ContactUs">
        <Contact />
      </div>
    </div>
  );
};

export default Home;
