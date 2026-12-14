import React from "react";
import Hero from "../components/home/Hero";
import Treatment from "../components/home/Treatment";
import Intro from "../components/home/Intro";
import Doctor from "../components/home/Doctor";
import WhyUs from "../components/home/WhyUs";

const Home = () => {
  return (
    <div>
      <Hero />
      <Treatment />
      <Intro />
      <Doctor />
      <WhyUs />
    </div>
  );
};

export default Home;
