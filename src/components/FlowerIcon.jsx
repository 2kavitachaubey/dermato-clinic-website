import React from "react";
import "./FlowerIcon.css";

const FlowerIcon = ({ size = 28, className = "" }) => {
  return (
    <img
      src="/images/five-petal-flower.png"
      alt=""
      aria-hidden="true"
      className={`flower-icon ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

export default FlowerIcon;
