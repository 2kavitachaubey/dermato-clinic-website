import { useState } from "react";
import testimonials from "../../data/testimonials";
import "./Testimonial.css";

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const review = testimonials[index];
  const total = testimonials.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="testimonials">
      <div className="container testimonials-inner">
        <span className="testimonials-label">
          Patient stories · {index + 1} / {total}
        </span>

        <span className="testimonials-mark" aria-hidden="true">
          “
        </span>

        <blockquote className="testimonial-quote" aria-live="polite">
          <p>{review.quote}</p>
        </blockquote>

        <div className="testimonial-author">
          <strong>{review.name}</strong>
          <span>{review.role}</span>
        </div>

        <div className="testimonials-nav">
          <button
            type="button"
            className="testimonials-btn testimonials-btn--prev"
            onClick={prev}
            aria-label="Previous review"
          >
            <i className="ri-arrow-left-line"></i>
          </button>
          <button
            type="button"
            className="testimonials-btn testimonials-btn--next"
            onClick={next}
            aria-label="Next review"
          >
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
