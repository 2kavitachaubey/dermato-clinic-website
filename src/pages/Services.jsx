import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import services from "../data/services";
import ArrowIcon from "../components/ArrowIcon";
import "./Services.css";
import { useState } from "react";

const categories = ["All", "Medical", "Cosmetic"];

const Services = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const search = query.trim().toLowerCase();
  const visible = services
    .filter((s) => category === "All" || s.category === category)
    .filter((s) =>
      (s.title + " " + s.shortDesc).toLowerCase().includes(search),
    );

  let sorted = visible;
  if (sort === "az")
    sorted = [...visible].sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "za")
    sorted = [...visible].sort((a, b) => b.title.localeCompare(a.title));

  return (
    <>
      <PageHeader
        linkTitle="Services"
        title="Our services"
        subtitle="Medical and cosmetic dermatology, planned around your skin."
      />
      <section className="services container">
        <div className="services-toolbar">
          <div className="services-search">
            <i className="ri-search-line" aria-hidden="true"></i>
            <label htmlFor="service-search" className="sr-only">
              Search treatments
            </label>
            <input
              type="search"
              id="service-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatments, e.g. acne, laser"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <fieldset className="services-filters">
            <legend className="sr-only">Filter by category</legend>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${cat === category ? "active" : ""}`}
                aria-pressed={cat === category}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </fieldset>

          <label className="services-sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Recommended</option>
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
            </select>
          </label>
        </div>

        <div className="services-grid">
          {sorted.map((s) => (
            <Link
              to={`/services/${s.id}`}
              className="service-card hover-arrow-icon"
              key={s.id}
            >
              <div className="service-card__image">
                <img src={s.image} alt="" />
                <span className="service-card__badge">{s.category}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.shortDesc}</p>
              <div className="service-card__footer">
                <span className="service-card__more">Learn more</span>
                <ArrowIcon />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
