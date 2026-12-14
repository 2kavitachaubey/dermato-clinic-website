import whyUs from "../../data/whyUs";
import Button from "../Button";
import "./WhyUs.css";

const WhyUs = () => {
  return (
    <section className="why">
      <div className="container">
        <div className="why-head">
          <span className="why-label">Why choose us</span>
          <h2>Skin care you can trust</h2>
        </div>

        <div className="why-grid">
          {whyUs.map((item) => (
            <div
              key={item.title}
              className={`why-card why-${item.size} why-${item.color}`}
              style={item.image ? { "--bg": `url(${item.image})` } : undefined}
            >
              <i className={`${item.icon} why-icon`}></i>
              <div className="why-text">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>

              {/* only the extra-wide card gets a button */}
              {item.size === "extra" && (
                <Button to="/contact" variant="primary" className="why-btn">
                  Talk to us
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
