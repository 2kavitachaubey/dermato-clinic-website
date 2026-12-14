import React from "react";
import Hero from "../components/home/Hero";
import Treatment from "../components/home/Treatment";
import Intro from "../components/home/Intro";
import Doctor from "../components/home/Doctor";

const Home = () => {
  return (
    <div>
      <Hero />
      <Treatment />
      <Intro />
      <Doctor />
    </div>
  );
};

export default Home;
