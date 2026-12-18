import { Link, useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import services from "../data/services";
import ArrowIcon from "../components/ArrowIcon";
import "./Services.css";
import { useState } from "react";

const categories = ["All", "Medical", "Cosmetic"];
const PER_PAGE = 8;

const Services = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const setPage = (n) => setSearchParams({ page: n });

  // search + filter
  const search = query.trim().toLowerCase();
  const visible = services
    .filter((s) => category === "All" || s.category === category)
    .filter((s) =>
      (s.title + " " + s.shortDesc).toLowerCase().includes(search),
    );

  // sort
  let sorted = visible;
  if (sort === "az")
    sorted = [...visible].sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "za")
    sorted = [...visible].sort((a, b) => b.title.localeCompare(a.title));

  //pagination
  const totalPages = Math.ceil(sorted.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const pageItems = sorted.slice(start, start + PER_PAGE);

  const resetAll = () => {
    setQuery("");
    setCategory("All");
    setSort("default");
    setPage(1);
  };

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
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search treatments, e.g. acne, laser"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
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
                aria-pressed={cat === category}
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`filter-btn ${cat === category ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </fieldset>
          <label className="services-sort">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              <option value="default">Default</option>
              <option value="az">Name A-Z</option>
              <option value="za">Name Z-A</option>
            </select>
          </label>
        </div>
        {sorted.length === 0 ? (
          <div className="services-empty">
            <h3>No treatments match “{query}”</h3>
            <p>Try another word, or clear the search and filters.</p>
            <button
              type="button"
              className="services-empty__btn"
              onClick={resetAll}
            >
              Clear search and filters
            </button>
          </div>
        ) : (
          <div className="services-grid">
            {pageItems.map((s) => (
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
        )}
        {totalPages > 1 && (
          <nav className="services-pagination" aria-label="Pagination">
            <button
              type="button"
              className="page-btn page-btn--prev"
              disabled={page === 1}
              onClick={() => {
                setPage(page - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Previous page"
            >
              <i className="ri-arrow-left-s-line" aria-hidden="true"></i>
            </button>
            <span className="page-info">{page}</span>
            <button
              type="button"
              className="page-btn page-btn--next"
              disabled={page === totalPages}
              onClick={() => {
                setPage(page + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Next page"
            >
              <i className="ri-arrow-right-s-line" aria-hidden="true"></i>
            </button>
          </nav>
        )}
      </section>
    </>
  );
};

export default Services;
