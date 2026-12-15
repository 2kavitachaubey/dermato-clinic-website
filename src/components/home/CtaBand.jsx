import { Link } from "react-router-dom";
import Button from "../Button";
import "./CtaBand.css";

const CtaBand = () => {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <h2>Your skin, cared for by experts.</h2>
        <div className="cta-side">
          <p>Book a consultation and get a treatment plan made for you.</p>
          <Button to="/appointment">Book an appointment</Button>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
