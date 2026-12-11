import React from "react";
import services from "../../data/services";
import { Link } from "react-router-dom";
import "./Treatment.css";
import FlowerIcon from "../FlowerIcon";

const Treatment = () => {
  const items = [...services, ...services];
  return (
    <section className="treatment">
      <div className="container">
        <div className="treatments-box">
          <div className="treatments-fan">
            {items.map((service, idx) => (
              <div
                key={`${service.id}-${idx}`}
                className="fan-item"
                style={{ "--angle": `${idx * (360 / items.length)}deg` }}
              >
                <div className="fan-pill">
                  <img src={service.image} alt="" />
                  <span>{service.title}</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/services" className="treatments-notch flower-hover">
            <svg
              className="notch-shape"
              viewBox="0 0 480 140"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 140 C100 140 140 0 240 0 C340 0 380 140 480 140 Z" />
            </svg>
            <FlowerIcon size={28} />
            <p>Explore our treatments</p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Treatment;
