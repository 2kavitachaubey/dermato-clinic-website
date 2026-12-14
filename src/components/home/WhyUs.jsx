import whyUs from "../../data/whyUs";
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
              key={item}
              className={`why-card why-${item.size} why-${item.color}`}
            >
              <i className={`${item.icon} why-icon`}></i>
              <div className="why-text">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
