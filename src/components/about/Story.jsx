import Button from "../Button";
import FlowerIcon from "../FlowerIcon";
import "./Story.css";

const points = [
  "Board-certified dermatologists",
  "Personalised treatment plans",
  "Safe, evidence-based care",
];

const Story = () => {
  return (
    <section className="story">
      <div className="container story-inner">
        <div className="story-content">
          <span className="story-label">Our story</span>
          <h2>Skin care that starts with listening</h2>

          <p>
            Dermato began with a simple idea: everyone deserves a dermatologist
            who takes the time to understand their skin. For over 15 years we've
            combined proven medical treatments with a calm, personal approach,
            so every visit feels unhurried and clear.
          </p>
          <p>
            Today our team of 25+ specialists cares for more than 10,000
            patients. That care runs from everyday concerns like acne and
            pigmentation to advanced laser and anti-ageing treatments. Whatever
            brings you in, we'll explain your options honestly and build a plan
            that fits your skin and your life.
          </p>

          <ul className="story-points">
            {points.map((point) => (
              <li key={point}>
                <FlowerIcon size={28} />
                {point}
              </li>
            ))}
          </ul>

          <Button to="/appointment" variant="primary">
            Book a consultation
          </Button>
        </div>

        <div className="story-photo">
          <img src="/images/clinic2.jpg" alt="Inside the Dermato clinic" />
        </div>
      </div>
    </section>
  );
};

export default Story;
