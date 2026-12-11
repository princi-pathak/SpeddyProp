import React from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=75')",
        }}
      >
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" data-i18n="nav.home">
              Home
            </Link>
            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
            <span data-i18n="footer.terms">Terms of Service</span>
          </nav>
          <span className="eyebrow" data-i18n="privacy_page.eyebrow">
            Legal
          </span>
          <h1 data-i18n-html="terms_page.hero_title">
            Terms of <em>Service</em>
          </h1>
          <p className="section-lead" data-i18n="terms_page.hero_lead">
            Terms governing your access to the SpeddyProp website and mobile application.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="legal-card">
                <h2 data-i18n="terms_page.h1">1. Acceptance of Terms</h2>
                <p data-i18n="terms_page.p1">
                  By accessing the SpeddyProp website or mobile application, you agree to comply
                  with these Terms of Service and all applicable laws.
                </p>

                <h2 data-i18n="terms_page.h2">2. Use of the Service</h2>
                <p data-i18n="terms_page.p2">
                  SpeddyProp provides a real estate metasearch experience designed to help users
                  discover and compare property information. Property details and availability are
                  subject to change.
                </p>

                <h2 data-i18n="terms_page.h3">3. Intellectual Property</h2>
                <p data-i18n="terms_page.p3">
                  All SpeddyProp branding, logos, interface designs, and written content on this
                  website belong to SpeddyProp and may not be reproduced without permission.
                </p>

                <h2 data-i18n="terms_page.h4">4. Contact</h2>
                <p>
                  <span data-i18n="terms_page.p4_prefix">
                    If you have questions about these terms, reach out to
                  </span>{' '}
                  <a href="mailto:klever_correa@innovatechglobal.com">
                    klever_correa@innovatechglobal.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Terms;
