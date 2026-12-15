import { useState } from "react";
import faqs from "../../data/faqs";
import "./Faqs.css";
import { Link } from "react-router-dom";

const Faqs = () => {
  const [active, setActive] = useState(0);
  const current = faqs[active];
  return (
    <section className="faq">
      <div className="container">
        <div className="faq-head">
          <h2>Questions, answered</h2>
          <p>
            Still unsure? <Link to="/contact">Contact us</Link>
          </p>
        </div>

        <div className="faq-body">
          <ul className="faq-list">
            {faqs.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`faq-question ${active === idx ? "isActive" : ""}`}
                  onClick={() => setActive(idx)}
                  aria-pressed={active === idx}
                >
                  <span className="faq-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="faq-text">{item.question}</span>
                  <i
                    className={
                      active === idx ? "ri-arrow-right-line" : "ri-add-line"
                    }
                    aria-hidden="true"
                  ></i>
                </button>
              </li>
            ))}
          </ul>

          <div className="faq-answer" aria-live="polite">
            <span className="faq-answer-label">
              Answer · {String(active + 1).padStart(2, "0")}
            </span>
            <h3>{current.question}</h3>
            <p>{current.answer}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
