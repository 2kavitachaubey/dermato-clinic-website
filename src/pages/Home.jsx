import React from "react";
import Hero from "../components/home/Hero";
import Treatment from "../components/home/Treatment";
import Intro from "../components/home/Intro";
import Doctor from "../components/home/Doctor";
import WhyUs from "../components/home/WhyUs";
import Condition from "../components/home/Condition";

const Home = () => {
  return (
    <div>
      <Hero />
      <Treatment />
      <Intro />
      <Doctor />
      <WhyUs />
      <Condition />
    </div>
  );
};

export default Home;
