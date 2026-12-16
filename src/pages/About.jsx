import PageHeader from "../components/PageHeader";
import Intro from "../components/home/Intro.jsx";
import Doctor from "../components/home/Doctor.jsx";
import WhyUs from "../components/home/WhyUs.jsx";
import CtaBand from "../components/home/CtaBand.jsx";
import Story from "../components/about/Story.jsx";

const About = () => {
  return (
    <div>
      <PageHeader
        title="About us"
        subtitle="Expert dermatology care, built on trust and a gentle touch."
      />
      <Intro />
      <Story />
      <Doctor />
      <WhyUs />
      <CtaBand />
    </div>
  );
};

export default About;
