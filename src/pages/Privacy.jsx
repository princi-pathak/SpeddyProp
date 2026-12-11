import React from 'react';
import { Link } from 'react-router-dom';

const Privacy = () => {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=75')",
        }}
      >
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" data-i18n="nav.home">
              Home
            </Link>
            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
            <span data-i18n="footer.privacy">Privacy Policy</span>
          </nav>
          <span className="eyebrow" data-i18n="privacy_page.eyebrow">
            Legal
          </span>
          <h1 data-i18n-html="privacy_page.hero_title">
            Privacy <em>Policy</em>
          </h1>
          <p className="section-lead" data-i18n="privacy_page.hero_lead">
            How SpeddyProp handles website preferences, enquiries, and user privacy.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="legal-card">
                <h2 data-i18n="privacy_page.h1">1. Information We Collect</h2>
                <p data-i18n-html="privacy_page.p1">
                  When you visit our website or contact us, we only collect information you
                  voluntarily provide—such as your name, email address, and enquiry message—along
                  with basic browser preferences like your selected display language (
                  <code>speddy_lang</code> stored locally in your browser).
                </p>

                <h2 data-i18n="privacy_page.h2">2. How We Use Information</h2>
                <ul>
                  <li data-i18n="privacy_page.li1">
                    To respond to support requests, feedback, or business enquiries.
                  </li>
                  <li data-i18n="privacy_page.li2">
                    To remember your chosen language preference (English or Spanish) across pages.
                  </li>
                  <li data-i18n="privacy_page.li3">
                    To maintain and improve the SpeddyProp website and mobile application
                    experience.
                  </li>
                </ul>

                <h2 data-i18n-html="privacy_page.h3">3. Data Sharing &amp; Security</h2>
                <p data-i18n="privacy_page.p3">
                  We do not sell your personal information. Access to enquiry details is limited to
                  team members handling your request.
                </p>

                <h2 data-i18n="privacy_page.h4">4. Contact</h2>
                <p>
                  <span data-i18n="privacy_page.p4_prefix">
                    For privacy-related questions, please contact us at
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

export default Privacy;
