import { Link, useParams } from "react-router-dom";
import services from "../data/services";
import PageHeader from "../components/PageHeader";
import { useState } from "react";
import Button from "../components/Button";
import CtaBand from "../components/home/CtaBand";
import "./ServiceDetails.css";

const ServiceDetails = () => {
  const { id } = useParams();

  const [openFaq, setOpenFaq] = useState(null);
  const service = services.find((item) => item.id === id);

  if (!service) {
    return (
      <>
        <PageHeader
          title="Service not found"
          subtitle="We couldn't find that treatment."
          crumbs={[{ to: "/services", label: "Services" }]}
        />
        <section className="service-detail container">
          <div className="service-missing">
            <p>The link may be wrong, or the service may have been removed.</p>
            <Button to="/services">Back to all services</Button>
          </div>
        </section>
      </>
    );
  }

  const otherServices = services.filter((s) => s.id !== id).slice(0, 6);

  const toggleFaq = (faqId) => {
    setOpenFaq(openFaq === faqId ? null : faqId);
  };
  return (
    <>
      <PageHeader
        title={service.title}
        subtitle={service.shortDesc}
        crumbs={[{ to: "/services", label: "Services" }]}
      />

      <section className="service-detail container">
        <article className="service-detail__main">
          <img
            src={service.image}
            alt={service.title}
            className="service-detail__image"
          />
          <section className="service-detail__overview">
            <span className="eyebrow">Overview</span>
            <h2>What the treatment involves</h2>
            <p>{service.description}</p>
          </section>
          <section className="service-detail__benefits">
            <h2>Benefits</h2>
            <ul className="benefits-list">
              {service.benefits.map((benefit) => (
                <li className="benefits-list__item" key={benefit}>
                  <i className="ri-checkbox-circle-line" aria-hidden="true"></i>
                  {benefit}
                </li>
              ))}
            </ul>
          </section>
          <section className="service-detail__faq">
            <h2>Common questions</h2>
            {service.faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  className={`faq-item ${isOpen ? "open" : ""}`}
                  key={faq.id}
                >
                  <button
                    type="button"
                    className="faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                  >
                    {faq.question}
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <p className="faq-item__answer">{faq.answer}</p>}
                </div>
              );
            })}
          </section>
        </article>

        <aside className="service-detail__sidebar">
          <div className="glance-card">
            <h2>At a glance</h2>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{service.category}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{service.duration}</dd>
              </div>
              <div>
                <dt>Recovery</dt>
                <dd>{service.recovery}</dd>
              </div>
            </dl>
            <Button to="/appointment">Book this treatment</Button>
          </div>

          <nav className="other-services" aria-label="Other services">
            <h2>Other services</h2>
            {otherServices.map((s) => (
              <Link
                to={`/services/${s.id}`}
                className="other-services__link"
                key={s.id}
              >
                {s.title}
                <i className="ri-arrow-right-line" aria-hidden="true"></i>
              </Link>
            ))}
            <Link to="/services" className="other-services__all">
              View all services
            </Link>
          </nav>
        </aside>
      </section>

      <CtaBand />
    </>
  );
};

export default ServiceDetails;
