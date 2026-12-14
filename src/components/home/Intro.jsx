import Counter from "../Counter";
import Button from "../Button";
import "./Intro.css";
import stats from "../../data/stats";

const Intro = () => {
  return (
    <section className="intro">
      <div className="container">
        <div className="intro-band">
          <div className="intro-content">
            <span className="intro-label">About Dermato</span>
            <h2>
              Dermatology care built
              <br />
              on trust and expertise
            </h2>
            <p>
              Your clinic's intro paragraph goes here: who you are, what you
              treat, and
              <br />
              what makes your approach different.
            </p>
            <Button to="/about" variant="primary">
              Learn more about us
            </Button>
          </div>

          <div className="intro-stats">
            {stats.map((stat, idx) => (
              <div key={`${stat.label}-${idx}`} className="intro-stat">
                <Counter target={stat.target} suffix={stat.suffix} />
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
