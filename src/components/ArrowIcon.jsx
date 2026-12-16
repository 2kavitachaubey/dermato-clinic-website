import React from "react";
import { Link } from "react-router-dom";
import "./ArrowIcon.css";

const ArrowIcon = ({ className = "", to }) => {
  const classes = `arrow-icon ${className}`;
  if (to) {
    return (
      <Link to={to} className={`${classes} arrow-hover`}>
        <i className="ri-arrow-right-up-line"></i>
      </Link>
    );
  }
  return (
    <span className={`${classes} arrow-hover`}>
      <i className="ri-arrow-right-up-line"></i>
    </span>
  );
};

export default ArrowIcon;
