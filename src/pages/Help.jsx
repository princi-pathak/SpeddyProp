import React from 'react';
import { Link } from 'react-router-dom';

const Help = () => {
  return (
    <>
      {/* ================= PAGE HERO ================= */}
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=75')",
        }}
      >
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" data-i18n="nav.home">
              Home
            </Link>
            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
            <span data-i18n="footer.help">Help Centre</span>
          </nav>
          <span className="eyebrow" data-i18n="footer.support">
            Support
          </span>
          <h1 data-i18n-html="help_page.hero_title">
            How can we <em>help you?</em>
          </h1>
          <p className="section-lead" data-i18n="help_page.hero_lead">
            Search frequently asked questions about using SpeddyProp or reach out to our support
            team.
          </p>
        </div>
      </section>

      {/* ================= FAQ SEARCH & ACCORDION ================= */}
      <section className="section-pad">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="sp-form mb-4">
                <label
                  htmlFor="helpSearch"
                  className="form-label visually-hidden"
                  data-i18n="help_page.search_label"
                >
                  Search help topics
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <i className="fa-solid fa-magnifying-glass text-muted" aria-hidden="true" />
                  </span>
                  <input
                    type="search"
                    id="helpSearch"
                    className="form-control border-start-0"
                    placeholder="Search questions (e.g., download, favourites, language)..."
                    data-i18n-placeholder="help_page.search_placeholder"
                  />
                </div>
              </div>

              <div className="accordion sp-accordion" id="helpAccordion">
                <div className="accordion-item" data-faq-item>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq1"
                      aria-expanded="true"
                      aria-controls="faq1"
                      data-i18n="help_page.faq1_q"
                    >
                      How do I download the SpeddyProp mobile app?
                    </button>
                  </h2>
                  <div
                    id="faq1"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#helpAccordion"
                  >
                    <div className="accordion-body" data-i18n="help_page.faq1_a">
                      You can download SpeddyProp from the Apple App Store or Google Play using the
                      download buttons on our homepage and footer.
                    </div>
                  </div>
                </div>

                <div className="accordion-item" data-faq-item>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq2"
                      aria-expanded="false"
                      aria-controls="faq2"
                      data-i18n="help_page.faq2_q"
                    >
                      How do I search and filter properties?
                    </button>
                  </h2>
                  <div
                    id="faq2"
                    className="accordion-collapse collapse"
                    data-bs-parent="#helpAccordion"
                  >
                    <div className="accordion-body" data-i18n="help_page.faq2_a">
                      Use the search bar inside the app to enter a location or property type, then
                      apply filters to narrow down homes or apartments that match your criteria.
                    </div>
                  </div>
                </div>

                <div className="accordion-item" data-faq-item>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq3"
                      aria-expanded="false"
                      aria-controls="faq3"
                      data-i18n="help_page.faq3_q"
                    >
                      How can I save my favourite properties?
                    </button>
                  </h2>
                  <div
                    id="faq3"
                    className="accordion-collapse collapse"
                    data-bs-parent="#helpAccordion"
                  >
                    <div className="accordion-body" data-i18n="help_page.faq3_a">
                      Tap the heart icon on any property card to save it to your favourites list so
                      you can compare your top picks anytime.
                    </div>
                  </div>
                </div>

                <div className="accordion-item" data-faq-item>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq4"
                      aria-expanded="false"
                      aria-controls="faq4"
                      data-i18n="help_page.faq4_q"
                    >
                      Is SpeddyProp available in English and Spanish?
                    </button>
                  </h2>
                  <div
                    id="faq4"
                    className="accordion-collapse collapse"
                    data-bs-parent="#helpAccordion"
                  >
                    <div className="accordion-body" data-i18n="help_page.faq4_a">
                      Yes. You can switch between English (EN) and Spanish (ES) at any time using
                      the language switcher in the top header.
                    </div>
                  </div>
                </div>

                <div className="accordion-item" data-faq-item>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq5"
                      aria-expanded="false"
                      aria-controls="faq5"
                      data-i18n="help_page.faq5_q"
                    >
                      How do I contact SpeddyProp support?
                    </button>
                  </h2>
                  <div
                    id="faq5"
                    className="accordion-collapse collapse"
                    data-bs-parent="#helpAccordion"
                  >
                    <div className="accordion-body">
                      <span data-i18n="help_page.faq5_a_prefix">Visit our</span>{' '}
                      <Link to="/contact" data-i18n="footer.contact_us">
                        Contact Us
                      </Link>{' '}
                      <span data-i18n="help_page.faq5_a_mid">page or email us directly at</span>{' '}
                      <a href="mailto:klever_correa@innovatechglobal.com">
                        klever_correa@innovatechglobal.com
                      </a>
                      .
                    </div>
                  </div>
                </div>
              </div>

              <p id="helpEmpty" className="text-center text-muted py-4" hidden>
                <span data-i18n="help_page.empty_prefix">
                  No matching questions found. Try another keyword or
                </span>{' '}
                <Link to="/contact" data-i18n="help_page.empty_link">
                  contact our team
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Help;
