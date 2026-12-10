import { Link } from "react-router-dom";
import "./Button.css";

const Button = ({ to, variant = "primary", children, className = "" }) => {
  const classes = `btn btn-${variant} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  return <button className={classes}>{children}</button>;
};

export default Button;
