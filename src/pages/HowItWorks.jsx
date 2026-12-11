import React from 'react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  return (
    <>
      {/* ================= 1. CREATIVE BREADCRUMB BANNER ================= */}
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=75')",
        }}
      >
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" data-i18n="nav.home">
              Home
            </Link>
            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
            <span data-i18n="nav.how">How It Works</span>
          </nav>
          <span className="eyebrow" data-i18n="hiw.eyebrow">
            How It Works
          </span>
          <h1 data-i18n-html="hiw_page.hero_title">
            Your property journey <em>made simple.</em>
          </h1>
          <p className="section-lead" data-i18n="hiw_page.hero_lead">
            From your first search to your next move, SpeddyProp keeps every step clear, fast, and
            organized on mobile.
          </p>
        </div>
      </section>

      {/* ================= 2. INTRODUCTION & 3. STEP-BY-STEP PROCESS (5 STEPS) ================= */}
      <section className="section-pad">
        <div className="container">
          <div className="row g-5 align-items-stretch timeline-split">
            <div className="col-lg-5" data-reveal="left">
              <span className="eyebrow" data-i18n="hiw_page.process_eyebrow">
                Step-By-Step Process
              </span>
              <h2 className="section-title" data-i18n="hiw_page.process_title">
                Five simple steps from download to move.
              </h2>
              <p className="section-lead" data-i18n="hiw_page.process_lead">
                Follow a straightforward mobile workflow built to eliminate guesswork and keep your
                favourite properties in one place.
              </p>
              <div className="split-media mt-4">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=75"
                  alt="Handing over modern house keys"
                  width={900}
                  height={675}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="col-lg-7">
              <div className="timeline-list">
                <article className="timeline-item" data-step>
                  <span className="timeline-num">01</span>
                  <div className="timeline-body">
                    <h3 data-i18n="hiw.step1_title">Download the App</h3>
                    <p data-i18n="hiw.step1_desc">
                      Get SpeddyProp from the App Store or Google Play.
                    </p>
                  </div>
                </article>
                <article className="timeline-item" data-step>
                  <span className="timeline-num">02</span>
                  <div className="timeline-body">
                    <h3 data-i18n="hiw.step2_title">Explore Properties</h3>
                    <p data-i18n="hiw.step2_desc">
                      Browse available property information in the app.
                    </p>
                  </div>
                </article>
                <article className="timeline-item" data-step>
                  <span className="timeline-num">03</span>
                  <div className="timeline-body">
                    <h3 data-i18n="hiw_page.step3_title">Discover Property Details</h3>
                    <p data-i18n="hiw_page.step3_desc">
                      View photos, room counts, and key features for each listing together in one
                      clean screen.
                    </p>
                  </div>
                </article>
                <article className="timeline-item" data-step>
                  <span className="timeline-num">04</span>
                  <div className="timeline-body">
                    <h3 data-i18n="hiw_page.step4_title">Compare Your Options</h3>
                    <p data-i18n="hiw_page.step4_desc">
                      Save your favourite homes and apartments so you can weigh what matters most
                      side by side.
                    </p>
                  </div>
                </article>
                <article className="timeline-item" data-step>
                  <span className="timeline-num">05</span>
                  <div className="timeline-body">
                    <h3 data-i18n="hiw.step3_title">Take the Next Step</h3>
                    <p data-i18n="hiw.step3_desc">
                      Continue with the next step supported by the app.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. HOW SPEDDYPROP SIMPLIFIES PROPERTY DISCOVERY ================= */}
      <section className="section-pad surface-navy">
        <div className="container">
          <div className="text-center mx-auto mb-5 head-narrow" data-reveal>
            <span className="eyebrow eyebrow--light" data-i18n="hiw_page.effortless_eyebrow">
              Why It Feels Effortless
            </span>
            <h2 className="section-title" data-i18n="hiw_page.effortless_title">
              How SpeddyProp simplifies property discovery.
            </h2>
          </div>
          <div className="row g-4">
            <div className="col-md-4" data-reveal>
              <article className="sp-card sp-card--dark">
                <div className="sp-card-icon">
                  <i className="fa-solid fa-layer-group" aria-hidden="true" />
                </div>
                <h3 data-i18n="hiw_page.card1_title">Consistent Layout</h3>
                <p data-i18n="hiw_page.card1_desc">
                  Every listing follows a uniform structure so you never waste time hunting for
                  basic details.
                </p>
              </article>
            </div>
            <div className="col-md-4" data-reveal>
              <article className="sp-card sp-card--dark">
                <div className="sp-card-icon">
                  <i className="fa-solid fa-sliders" aria-hidden="true" />
                </div>
                <h3 data-i18n="hiw_page.card2_title">Fast Filtering</h3>
                <p data-i18n="hiw_page.card2_desc">
                  Switch between All, Houses, and Apartments or search a location in seconds.
                </p>
              </article>
            </div>
            <div className="col-md-4" data-reveal>
              <article className="sp-card sp-card--dark">
                <div className="sp-card-icon">
                  <i className="fa-solid fa-heart" aria-hidden="true" />
                </div>
                <h3 data-i18n="hiw_page.card3_title">Always Organized</h3>
                <p data-i18n="hiw_page.card3_desc">
                  Keep your saved shortlist ready whenever you visit neighbourhoods or compare
                  options.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5. EXPLORE THE APP INTERFACE ================= */}
      <section className="preview-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-reveal="left">
              <span className="eyebrow" data-i18n="hiw_page.app_eyebrow">
                App Interface
              </span>
              <h2 className="section-title" data-i18n="hiw_page.app_title">
                Explore the SpeddyProp mobile experience.
              </h2>
              <p className="section-lead" data-i18n="hiw_page.app_lead">
                Built from the ground up for comfortable one-handed browsing on your phone.
              </p>
              <ul className="check-list">
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />
                  <span data-i18n="hiw_page.app_check1">
                    Instant search bar for location or property
                  </span>
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />
                  <span data-i18n="hiw_page.app_check2">
                    Quick category chips and featured property cards
                  </span>
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />
                  <span data-i18n="hiw_page.app_check3">
                    Clean bottom navigation for Home, Search, Favourites, and Profile
                  </span>
                </li>
              </ul>
            </div>
            <div className="col-lg-6" data-reveal="right">
              <div className="phone" data-phone>
                <div className="phone-screen" aria-label="Illustrative app screen">
                  <div className="ps-status" aria-hidden="true">
                    9:41
                    <span>
                      <i className="fa-solid fa-signal" />
                      <i className="fa-solid fa-wifi" />
                      <i className="fa-solid fa-battery-full" />
                    </span>
                  </div>
                  <div className="ps-top">
                    <div>
                      <small data-i18n="preview.phone_welcome">Welcome</small>
                      <b data-i18n="preview.phone_find">Find your place</b>
                    </div>
                    <svg aria-hidden="true">
                      <use href="#sp-mark" />
                    </svg>
                  </div>
                  <div className="ps-search">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    <span data-i18n="preview.phone_search_text">
                      Search location or property
                    </span>
                    <em>
                      <i
                        className="fa-solid fa-sliders"
                        aria-hidden="true"
                        style={{ color: 'inherit', fontSize: 'inherit', margin: 0 }}
                      />
                    </em>
                  </div>
                  <div className="ps-chips">
                    <span data-i18n="preview.chip_all">All</span>
                    <span data-i18n="preview.chip_houses">Houses</span>
                    <span data-i18n="preview.chip_apartments">Apartments</span>
                  </div>
                  <div className="ps-card">
                    <span className="ps-tag" data-i18n="preview.featured">
                      Featured
                    </span>
                    <span className="ps-fav">
                      <i className="fa-solid fa-heart" aria-hidden="true" />
                    </span>
                    <img
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=60"
                      alt=""
                      loading="lazy"
                    />
                    <div>
                      <b data-i18n="preview.listing1_title">Luxury Pool Residence</b>
                      <div className="ps-meta" style={{ padding: 0 }}>
                        <span>
                          <i className="fa-solid fa-bed" aria-hidden="true" />5
                        </span>
                        <span>
                          <i className="fa-solid fa-bath" aria-hidden="true" />4
                        </span>
                        <span>
                          <i className="fa-solid fa-ruler-combined" aria-hidden="true" />
                          <span data-i18n="preview.listing1_pool">Pool</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ps-row">
                    <img
                      src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=200&q=60"
                      alt=""
                      loading="lazy"
                    />
                    <div>
                      <b data-i18n="preview.listing2_title">Modern Family Home</b>
                      <small data-i18n-html="preview.listing2_meta">
                        3 bed &middot; 2 bath
                      </small>
                    </div>
                  </div>
                  <div className="ps-nav" aria-hidden="true">
                    <i className="fa-solid fa-house on" />
                    <i className="fa-solid fa-magnifying-glass" />
                    <i className="fa-regular fa-heart" />
                    <i className="fa-regular fa-user" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. YOUR PROPERTY SEARCH JOURNEY ================= */}
      <section className="section-pad journey-section">
        <div className="container">
          <div className="text-center mx-auto mb-5 head-narrow" data-reveal>
            <span className="eyebrow" data-i18n="hiw_page.journey_eyebrow">
              Your Search Journey
            </span>
            <h2 className="section-title journey-title" data-i18n-html="hero.tagline">
              FIND <b>|</b> MATCH <b>|</b> MOVE
            </h2>
            <p className="section-lead mx-auto mt-3" data-i18n="hiw_page.journey_lead">
              From your first search to your front door — three seamless stages designed around how
              you actually look for a home.
            </p>
          </div>

          <div className="journey-track">
            <div className="row g-4 journey-row">
              <div className="col-md-4 journey-col" data-step>
                <article className="journey-card">
                  <span className="journey-watermark" aria-hidden="true">
                    01
                  </span>
                  <div className="journey-card-top">
                    <div className="journey-icon" aria-hidden="true">
                      <i className="fa-solid fa-magnifying-glass" />
                    </div>
                    <span className="journey-pill" data-i18n-html="hiw_page.j1_pill">
                      01 &middot; Find
                    </span>
                  </div>
                  <h3 data-i18n="hiw_page.j1_title">Discover Options</h3>
                  <p data-i18n="hiw_page.j1_desc">
                    Explore available homes and apartments in your target neighbourhood with instant
                    clarity.
                  </p>
                  <div className="journey-meta">
                    <span>
                      <i className="fa-solid fa-compass" aria-hidden="true" />{' '}
                      <span data-i18n="hiw_page.j1_meta">Neighbourhood Search</span>
                    </span>
                  </div>
                </article>
              </div>

              <div className="col-md-4 journey-col" data-step>
                <article className="journey-card journey-card--featured">
                  <span className="journey-watermark" aria-hidden="true">
                    02
                  </span>
                  <div className="journey-card-top">
                    <div className="journey-icon" aria-hidden="true">
                      <i className="fa-solid fa-heart" />
                    </div>
                    <span className="journey-pill" data-i18n-html="hiw_page.j2_pill">
                      02 &middot; Match
                    </span>
                  </div>
                  <h3 data-i18n-html="hiw_page.j2_title">Compare &amp; Save</h3>
                  <p data-i18n="hiw_page.j2_desc">
                    Review details side by side and save the listings that fit your lifestyle and
                    budget.
                  </p>
                  <div className="journey-meta">
                    <span>
                      <i className="fa-solid fa-sliders" aria-hidden="true" />{' '}
                      <span data-i18n="hiw_page.j2_meta">Side-by-Side Shortlist</span>
                    </span>
                  </div>
                </article>
              </div>

              <div className="col-md-4 journey-col" data-step>
                <article className="journey-card">
                  <span className="journey-watermark" aria-hidden="true">
                    03
                  </span>
                  <div className="journey-card-top">
                    <div className="journey-icon" aria-hidden="true">
                      <i className="fa-solid fa-key" />
                    </div>
                    <span className="journey-pill" data-i18n-html="hiw_page.j3_pill">
                      03 &middot; Move
                    </span>
                  </div>
                  <h3 data-i18n="hiw_page.j3_title">Move Forward</h3>
                  <p data-i18n="hiw_page.j3_desc">
                    Take the next step supported by the app with clarity, speed, and total
                    confidence.
                  </p>
                  <div className="journey-meta">
                    <span>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />{' '}
                      <span data-i18n="hiw_page.j3_meta">Ready to Act</span>
                    </span>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FREQUENTLY ASKED QUESTIONS ================= */}
      <section className="section-pad surface-soft">
        <div className="container">
          <div className="row g-5 align-items-stretch timeline-split">
            <div className="col-lg-5" data-reveal="left">
              <span className="eyebrow" data-i18n="hiw_page.faq_eyebrow">
                Common Questions
              </span>
              <h2 className="section-title" data-i18n="hiw_page.faq_title">
                Everything about getting started.
              </h2>
              <p className="section-lead" data-i18n="hiw_page.faq_lead">
                Need more answers? Visit our Help Centre or reach out to our team directly.
              </p>
              <Link className="btn-brand btn-navy mt-4" to="/help">
                <span data-i18n="hiw_page.faq_cta">Visit Help Centre</span>{' '}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="col-lg-7" data-reveal="right">
              <div className="accordion sp-accordion" id="hiwFaq">
                <div className="accordion-item">
                  <h3 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#hiwFaq1"
                      aria-expanded="true"
                      aria-controls="hiwFaq1"
                      data-i18n="hiw_page.faq1_q"
                    >
                      Which devices support SpeddyProp?
                    </button>
                  </h3>
                  <div
                    id="hiwFaq1"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#hiwFaq"
                  >
                    <div className="accordion-body" data-i18n="hiw_page.faq1_a">
                      SpeddyProp is designed for both iOS (App Store) and Android (Google Play)
                      smartphones.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#hiwFaq2"
                      aria-expanded="false"
                      aria-controls="hiwFaq2"
                      data-i18n="hiw_page.faq2_q"
                    >
                      Can I save properties to compare later?
                    </button>
                  </h3>
                  <div
                    id="hiwFaq2"
                    className="accordion-collapse collapse"
                    data-bs-parent="#hiwFaq"
                  >
                    <div className="accordion-body" data-i18n="hiw_page.faq2_a">
                      Yes. You can favourite properties while browsing so your top options stay easy
                      to revisit.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#hiwFaq3"
                      aria-expanded="false"
                      aria-controls="hiwFaq3"
                      data-i18n="hiw_page.faq3_q"
                    >
                      How do I switch between English and Spanish?
                    </button>
                  </h3>
                  <div
                    id="hiwFaq3"
                    className="accordion-collapse collapse"
                    data-bs-parent="#hiwFaq"
                  >
                    <div className="accordion-body" data-i18n="hiw_page.faq3_a">
                      Use the EN / ES toggle in the top navigation bar on any page to switch
                      language preferences.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. DOWNLOAD THE APP CTA ================= */}
      <section className="cta-section" id="download">
        <div className="row g-0">
          <div className="col-lg-6" data-reveal="left">
            <img
              className="cta-img"
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=70"
              alt="Modern home interior"
              width={1200}
              height={1100}
              loading="lazy"
            />
          </div>
          <div className="col-lg-6">
            <div className="cta-body" data-reveal="right">
              <span className="eyebrow" data-i18n="cta.eyebrow">
                Download SpeddyProp
              </span>
              <h2 data-i18n-html="cta.title">
                Your Next Property Search <em>Starts Here.</em>
              </h2>
              <p className="cta-lead" data-i18n="cta.lead">
                Get the SpeddyProp app and start exploring today.
              </p>
              <div className="cta-actions">
                <a className="store-btn store-btn--yellow" href="#" data-store="ios" rel="noopener">
                  <i className="fa-brands fa-apple" aria-hidden="true" />
                  <span>
                    <small data-i18n="store.download_on">Download on the</small>
                    <strong>App Store</strong>
                  </span>
                </a>
                <a
                  className="store-btn store-btn--white"
                  href="#"
                  data-store="android"
                  rel="noopener"
                >
                  <i className="fa-brands fa-google-play" aria-hidden="true" />
                  <span>
                    <small data-i18n="store.get_it_on">Get it on</small>
                    <strong>Google Play</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
