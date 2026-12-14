import Button from "../Button";
import "./Doctor.css";

const facts = [
  "Board certified",
  "15+ years in practice",
  "Skin & hair specialist",
];

const Doctor = () => {
  return (
    <section className="doctor">
      <div className="container doctor-inner">
        <div className="doctor-photo">
          <img
            src="/images/doctor.jpg"
            alt="Dr. sarah lee, lead dermatologist"
          />
        </div>

        <div className="doctor-content">
          <span className="doctor-label">Meet your dermatologist</span>
          <h2>Personal care from a doctor who listens</h2>
          <p>
            A short bio goes here: training, what they specialise in, and how
            they like to work with patients.
          </p>

          <div className="doctor-facts">
            {facts.map((fact) => (
              <span key={fact} className="doctor-fact">
                {fact}
              </span>
            ))}
          </div>

          <div className="doctor-name">
            <strong>Dr. Sarah Lee</strong>
            <span>Lead dermatologist</span>
          </div>

          <Button to="/appointment" variant="primary">
            Book with the doctor
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Doctor;
