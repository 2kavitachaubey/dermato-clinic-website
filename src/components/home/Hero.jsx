import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-center">
          <h1>
            Healthy,{" "}
            <br />
            confident skin <br />
            starts here
          </h1>
          <p className="hero-text">
            Expert dermatology and gentle treatments,{" "}
            <br />
            designed around your skin and your goals.
            <br />
          </p>
        </div>

        <div className="hero-badge">
          <span className="hero-badge-icon">
            <img
              src="/images/global-certified.png"
              alt="global certified logo"
            />
          </span>
          <div>
            <strong>Board Certified</strong>
            <p>Dermatologist team</p>
          </div>
        </div>

        <div className="hero-review">
          <div className="hero-stars" aria-label="Rated 5 out of 5">
            <i className="ri-star-fill"></i>
            <i className="ri-star-fill"></i>
            <i className="ri-star-fill"></i>
            <i className="ri-star-fill"></i>
            <i className="ri-star-fill"></i>
          </div>
          <p>
            My skin has never felt this clear. The doctors explained every step
            and the results showed within weeks.
          </p>
          <div className="hero-review-footer">
            <div>
              <strong>Priya Sharma</strong>
              <span>Patient</span>
            </div>
            <img src="/images/review-female.jpg" alt="Priya Sharma" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
