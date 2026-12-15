import React from "react";
import Hero from "../components/home/Hero";
import Treatment from "../components/home/Treatment";
import Intro from "../components/home/Intro";
import Doctor from "../components/home/Doctor";
import WhyUs from "../components/home/WhyUs";
import Condition from "../components/home/Condition";
import Testimonials from "../components/home/Testimonials";
import Faqs from "../components/home/Faqs";
import CtaBand from "../components/home/CtaBand";
import Blogs from "../components/home/Blogs";

const Home = () => {
  return (
    <div>
      <Hero />
      <Treatment />
      <Intro />
      <Doctor />
      <WhyUs />
      <Condition />
      <Testimonials />
      <Blogs />
      <Faqs />
      <CtaBand />
    </div>
  );
};

export default Home;
