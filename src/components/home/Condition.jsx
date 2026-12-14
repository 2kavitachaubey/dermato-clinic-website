import React from "react";
import conditions from "../../data/condition";
import Button from "../Button";
import { Link } from "react-router-dom";
import "./Condition.css";

const Condition = () => {
  return (
    <section className="conditions">
      <div className="container conditions-inner">
        <div className="conditions-intro">
          <span className="conditions-label">Medical dermatology</span>
          <h2>Condition we treat</h2>
          <p>
            We diagnose and treat everyday and long-term skin problems, with a
            clear plan for each one.
          </p>
          <Button to="/services" variant="outline">
            See all condition
          </Button>
        </div>

        <ul className="conditions-list">
          {conditions.map((item, idx) => (
            <li key={item.id}>
              <Link to="/services" className="condition-row">
                <span className="condition-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="condition-text">
                  <strong>{item.name}</strong>
                  <span>{item.text}</span>
                </span>

                <span className="condition-arrow">
                  <i className="ri-arrow-right-up-line"></i>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Condition;
