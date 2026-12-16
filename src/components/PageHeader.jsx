import { Fragment } from "react";
import FlowerIcon from "./FlowerIcon";
import "./PageHeader.css";
import { Link } from "react-router-dom";

const PageHeader = ({ linkTitle, title, subtitle, crumbs = [] }) => {
  return (
    <section className="page-header container">
      <div className="page-header__band">
        <FlowerIcon
          size={260}
          className="page-header__flower page-header__flower--right"
        />
        <FlowerIcon
          size={200}
          className="page-header__flower page-header__flower--left"
        />
        <nav className="page-header__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <Fragment key={crumb.to}>
              <span className="page-header__sep" aria-hidden="true">
                /
              </span>
              <Link to={crumb.to}>{crumb.label}</Link>
            </Fragment>
          ))}

          <span className="page-header__sep" aria-hidden="true">
            /
          </span>
          <span className="page-header__current" aria-current="page">
            {linkTitle || title}
          </span>
        </nav>
        <h1 className="page-header__title">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHeader;
