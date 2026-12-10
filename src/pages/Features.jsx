import React from 'react'
import { Link } from 'react-router-dom'

const Features = () => {
    return (
        <>
                {/* ================= 1. CREATIVE BREADCRUMB BANNER ================= */}
                <section
                    className="page-hero"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=75')",
                    }}
                >
                    <div className="container">
                        <nav className="page-breadcrumb" aria-label="Breadcrumb">
                            <Link to="/" data-i18n="nav.home">
                                Home
                            </Link>
                            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
                            <span data-i18n="nav.features">Features</span>
                        </nav>
                        <span className="eyebrow" data-i18n="features.eyebrow">
                            Key Features
                        </span>
                        <h1>
                            Everything you need to <em>find your place.</em>
                        </h1>
                        <p className="section-lead" data-i18n="features.lead">
                            Simple tools that keep your property search clear and organised.
                        </p>
                    </div>
                </section>

                {/* ================= 2. FEATURES INTRODUCTION ================= */}
                <section className="section-pad">
                    <div className="container">
                        <div className="row align-items-end g-4 mb-5" data-reveal="">
                            <div className="col-lg-6">
                                <span className="eyebrow">Built For Clarity</span>
                                <h2 className="section-title mb-0">
                                    Focused tools for every step of your search.
                                </h2>
                            </div>
                            <div className="col-lg-5 offset-lg-1">
                                <p className="section-lead mb-0">
                                    Browse available homes, compare key specifications, and keep
                                    your shortlist ready wherever you are.
                                </p>
                            </div>
                        </div>

                        {/* ================= 5. PROPERTY DETAILS & INFORMATION (CORE 4 CARDS) ================= */}
                        <div className="row g-4">
                            <div className="col-md-6" data-feature="">
                                <article className="feature-card">
                                    <div className="feature-icon">
                                        <img src="/assets/img/search.png" alt="" />
                                    </div>
                                    <div>
                                        <h3 data-i18n="features.card1_title">
                                            Discover Properties
                                        </h3>
                                        <p data-i18n="features.card1_desc">
                                            Browse available properties in a clean, easy-to-use app.
                                        </p>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6" data-feature="">
                                <article className="feature-card">
                                    <div className="feature-icon">
                                        <img src="/assets/img/property.png" alt="" />
                                    </div>
                                    <div>
                                        <h3 data-i18n="features.card2_title">Property Details</h3>
                                        <p data-i18n="features.card2_desc">
                                            View the key details of each property in one place.
                                        </p>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6" data-feature="">
                                <article className="feature-card">
                                    <div className="feature-icon">
                                        <img src="/assets/img/route.png" alt="" />
                                    </div>
                                    <div>
                                        <h3 data-i18n="features.card3_title">Search Your Way</h3>
                                        <p data-i18n="features.card3_desc">
                                            Narrow down options based on your preferences.
                                        </p>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6" data-feature="">
                                <article className="feature-card">
                                    <div className="feature-icon">
                                        <img src="/assets/img/mobile.png" alt="" />
                                    </div>
                                    <div>
                                        <h3 data-i18n="features.card4_title">Always With You</h3>
                                        <p data-i18n="features.card4_desc">
                                            Access property information anytime on your phone.
                                        </p>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= 3. SMART PROPERTY DISCOVERY ================= */}
                <section className="section-pad surface-soft">
                    <div className="container">
                        <div className="row align-items-center g-5">
                            <div className="col-lg-6" data-reveal="left">
                                <div className="split-media">
                                    <img
                                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=75"
                                        alt="Modern luxury home with pool"
                                        width={1100}
                                        height={825}
                                        loading="lazy"
                                    />
                                    <span className="media-badge">
                                        <i className="fa-solid fa-sparkles" aria-hidden="true" />{' '}
                                        Smart Discovery
                                    </span>
                                </div>
                            </div>
                            <div className="col-lg-6" data-reveal="right">
                                <span className="eyebrow">Smart Property Discovery</span>
                                <h2 className="section-title">
                                    Explore houses and apartments in one clean feed.
                                </h2>
                                <p className="section-lead">
                                    Browse curated residential listings with clear photography, room
                                    counts, and essential highlights without switching between apps.
                                </p>
                                <ul className="check-list">
                                    <li>
                                        <i className="fa-solid fa-check" aria-hidden="true" />
                                        <span>
                                            Quick category chips for All, Houses, and Apartments
                                        </span>
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-check" aria-hidden="true" />
                                        <span>Featured property highlights at a glance</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= 4. ADVANCED PROPERTY SEARCH & 6. PERSONALIZED MATCHING ================= */}
                <section className="section-pad">
                    <div className="container">
                        <div className="row align-items-center g-5">
                            <div className="col-lg-6 order-lg-2" data-reveal="right">
                                <div className="split-media">
                                    <img
                                        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1100&q=75"
                                        alt="Contemporary villa exterior"
                                        width={1100}
                                        height={825}
                                        loading="lazy"
                                    />
                                    <span className="media-badge">
                                        <i className="fa-solid fa-sliders" aria-hidden="true" />{' '}
                                        Tailored Filters
                                    </span>
                                </div>
                            </div>
                            <div className="col-lg-6 order-lg-1" data-reveal="left">
                                <span className="eyebrow">Advanced Search &amp; Matching</span>
                                <h2 className="section-title">
                                    Narrow down properties that match your life.
                                </h2>
                                <p className="section-lead">
                                    Look up locations and property types in a few taps so you spend
                                    time only on homes that fit your daily needs.
                                </p>
                                <div className="row g-3 mt-3">
                                    <div className="col-sm-6">
                                        <div className="sp-card p-3">
                                            <h3 className="h6 mb-1">Location Lookup</h3>
                                            <p className="small">
                                                Search neighbourhoods and areas directly from the
                                                home bar.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="sp-card p-3">
                                            <h3 className="h6 mb-1">Personalized Matching</h3>
                                            <p className="small">
                                                Filter by property type and compare what matters
                                                most to you.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= 7. SAVE FAVOURITES, 8. MOBILE-FIRST, 9. EASY EXPLORATION, 10. SMART SEARCH ================= */}
                <section className="section-pad surface-navy">
                    <div className="container">
                        <div className="text-center mx-auto mb-5 head-narrow" data-reveal="">
                            <span className="eyebrow eyebrow--light">Everyday Experience</span>
                            <h2 className="section-title">
                                Designed for effortless mobile browsing.
                            </h2>
                        </div>

                        <div className="row g-4">
                            <div className="col-md-6 col-lg-3" data-reveal="">
                                <article className="sp-card sp-card--dark">
                                    <div className="sp-card-icon">
                                        <i className="fa-solid fa-heart" aria-hidden="true" />
                                    </div>
                                    <h3 data-i18n="preview.card5_title">Save your favourites</h3>
                                    <p data-i18n="preview.card5_desc">
                                        Keep the homes you like close at hand.
                                    </p>
                                </article>
                            </div>
                            <div className="col-md-6 col-lg-3" data-reveal="">
                                <article className="sp-card sp-card--dark">
                                    <div className="sp-card-icon">
                                        <i
                                            className="fa-solid fa-mobile-screen-button"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 data-i18n="preview.card2_title">Made for your phone</h3>
                                    <p data-i18n="preview.card2_desc">
                                        Search and browse comfortably, wherever you are.
                                    </p>
                                </article>
                            </div>
                            <div className="col-md-6 col-lg-3" data-reveal="">
                                <article className="sp-card sp-card--dark">
                                    <div className="sp-card-icon">
                                        <i
                                            className="fa-solid fa-wand-magic-sparkles"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3>Easy Property Exploration</h3>
                                    <p data-i18n="preview.card1_desc">
                                        A simple layout that keeps your property search clear.
                                    </p>
                                </article>
                            </div>
                            <div className="col-md-6 col-lg-3" data-reveal="">
                                <article className="sp-card sp-card--dark">
                                    <div className="sp-card-icon">
                                        <i
                                            className="fa-solid fa-magnifying-glass-location"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3>Smart Search Experience</h3>
                                    <p data-i18n="preview.card3_desc">
                                        Look up locations and property types in a few taps.
                                    </p>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= 11. APP SCREENSHOTS SHOWCASE ================= */}
                <section className="preview-section" id="preview">
                    <div className="container">
                        <div className="preview-head" data-reveal="">
                            <span className="eyebrow" data-i18n="preview.eyebrow">
                                App Preview
                            </span>
                            <h2 className="section-title" data-i18n="preview.title">
                                A look at the SpeddyProp app.
                            </h2>
                            <p className="section-lead" data-i18n="preview.lead">
                                Browse, compare and move forward, all from one polished mobile app.
                            </p>
                        </div>

                        <div className="preview-stage">
                            <div className="preview-col preview-col--l">
                                <div className="pv-card" data-reveal="left">
                                    <span className="pv-icon">
                                        <i
                                            className="fa-solid fa-wand-magic-sparkles"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="pv-num" aria-hidden="true">
                                        01
                                    </span>
                                    <div>
                                        <h3 data-i18n="preview.card1_title">
                                            Clean, easy-to-use design
                                        </h3>
                                        <p data-i18n="preview.card1_desc">
                                            A simple layout that keeps your property search clear.
                                        </p>
                                    </div>
                                </div>
                                <div className="pv-card" data-reveal="left">
                                    <span className="pv-icon">
                                        <i
                                            className="fa-solid fa-mobile-screen-button"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="pv-num" aria-hidden="true">
                                        02
                                    </span>
                                    <div>
                                        <h3 data-i18n="preview.card2_title">Made for your phone</h3>
                                        <p data-i18n="preview.card2_desc">
                                            Search and browse comfortably, wherever you are.
                                        </p>
                                    </div>
                                </div>
                                <div className="pv-card" data-reveal="left">
                                    <span className="pv-icon">
                                        <i
                                            className="fa-solid fa-magnifying-glass-location"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="pv-num" aria-hidden="true">
                                        03
                                    </span>
                                    <div>
                                        <h3 data-i18n="preview.card3_title">
                                            Smart property search
                                        </h3>
                                        <p data-i18n="preview.card3_desc">
                                            Look up locations and property types in a few taps.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="preview-device" data-reveal="">
                                <div className="phone" data-phone="">
                                    <div
                                        className="phone-screen"
                                        aria-label="Illustrative app screen"
                                    >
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
                                                <small data-i18n="preview.phone_welcome">
                                                    Welcome
                                                </small>
                                                <b data-i18n="preview.phone_find">Find your place</b>
                                            </div>
                                            <svg aria-hidden="true">
                                                <use href="#sp-mark" />
                                            </svg>
                                        </div>
                                        <div className="ps-search">
                                            <i
                                                className="fa-solid fa-magnifying-glass"
                                                aria-hidden="true"
                                            />
                                            <span data-i18n="preview.phone_search_text">
                                                Search location or property
                                            </span>
                                            <em>
                                                <i
                                                    className="fa-solid fa-sliders"
                                                    aria-hidden="true"
                                                    style={{
                                                        color: 'inherit',
                                                        fontSize: 'inherit',
                                                        margin: 0,
                                                    }}
                                                />
                                            </em>
                                        </div>
                                        <div className="ps-chips">
                                            <span data-i18n="preview.chip_all">All</span>
                                            <span data-i18n="preview.chip_houses">Houses</span>
                                            <span data-i18n="preview.chip_apartments">
                                                Apartments
                                            </span>
                                        </div>
                                        <div className="ps-card">
                                            <span className="ps-tag" data-i18n="preview.featured">
                                                Featured
                                            </span>
                                            <span className="ps-fav">
                                                <i
                                                    className="fa-solid fa-heart"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                            <img
                                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=60"
                                                alt=""
                                                loading="lazy"
                                            />
                                            <div>
                                                <b data-i18n="preview.listing1_title">
                                                    Luxury Pool Residence
                                                </b>
                                                <div className="ps-meta" style={{ padding: 0 }}>
                                                    <span>
                                                        <i
                                                            className="fa-solid fa-bed"
                                                            aria-hidden="true"
                                                        />
                                                        5
                                                    </span>
                                                    <span>
                                                        <i
                                                            className="fa-solid fa-bath"
                                                            aria-hidden="true"
                                                        />
                                                        4
                                                    </span>
                                                    <span>
                                                        <i
                                                            className="fa-solid fa-ruler-combined"
                                                            aria-hidden="true"
                                                        />
                                                        <span data-i18n="preview.listing1_pool">
                                                            Pool
                                                        </span>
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
                                                <b data-i18n="preview.listing2_title">
                                                    Modern Family Home
                                                </b>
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

                            <div className="preview-col preview-col--r">
                                <div className="pv-card" data-reveal="right">
                                    <span className="pv-icon">
                                        <i className="fa-solid fa-circle-info" aria-hidden="true" />
                                    </span>
                                    <span className="pv-num" aria-hidden="true">
                                        04
                                    </span>
                                    <div>
                                        <h3 data-i18n="preview.card4_title">
                                            Property information in one place
                                        </h3>
                                        <p data-i18n="preview.card4_desc">
                                            Key details for each property, together in the app.
                                        </p>
                                    </div>
                                </div>
                                <div className="pv-card" data-reveal="right">
                                    <span className="pv-icon">
                                        <i className="fa-solid fa-heart" aria-hidden="true" />
                                    </span>
                                    <span className="pv-num" aria-hidden="true">
                                        05
                                    </span>
                                    <div>
                                        <h3 data-i18n="preview.card5_title">
                                            Save your favourites
                                        </h3>
                                        <p data-i18n="preview.card5_desc">
                                            Keep the homes you like close at hand.
                                        </p>
                                    </div>
                                </div>
                                <div className="pv-card" data-reveal="right">
                                    <span className="pv-icon">
                                        <i className="fa-solid fa-route" aria-hidden="true" />
                                    </span>
                                    <span className="pv-num" aria-hidden="true">
                                        06
                                    </span>
                                    <div>
                                        <h3 data-i18n="preview.card6_title">Simple next steps</h3>
                                        <p data-i18n="preview.card6_desc">
                                            Move forward with the next step supported by the app.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="preview-note" data-i18n="preview.note">
                            Illustrative placeholders, not actual app screens.
                        </p>
                    </div>
                </section>

                {/* ================= 12. FREQUENTLY ASKED QUESTIONS ================= */}
                <section className="section-pad">
                    <div className="container">
                        <div className="row g-5 align-items-start">
                            <div className="col-lg-5" data-reveal="left">
                                <span className="eyebrow">Questions</span>
                                <h2 className="section-title">Frequently asked about features.</h2>
                                <p className="section-lead">
                                    Learn how SpeddyProp helps you search, save, and compare
                                    properties on mobile.
                                </p>
                                <Link className="btn-brand btn-navy mt-4" to="/how-it-works">
                                    See How It Works{' '}
                                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                                </Link>
                            </div>
                            <div className="col-lg-7" data-reveal="right">
                                <div className="accordion sp-accordion" id="featFaq">
                                    <div className="accordion-item">
                                        <h3 className="accordion-header">
                                            <button
                                                className="accordion-button"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#featFaq1"
                                                aria-expanded="true"
                                                aria-controls="featFaq1"
                                            >
                                                What property types can I explore in SpeddyProp?
                                            </button>
                                        </h3>
                                        <div
                                            id="featFaq1"
                                            className="accordion-collapse collapse show"
                                            data-bs-parent="#featFaq"
                                        >
                                            <div className="accordion-body">
                                                You can browse all available listings or filter
                                                specifically between houses and apartments.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h3 className="accordion-header">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#featFaq2"
                                                aria-expanded="false"
                                                aria-controls="featFaq2"
                                            >
                                                How do saved favourites work?
                                            </button>
                                        </h3>
                                        <div
                                            id="featFaq2"
                                            className="accordion-collapse collapse"
                                            data-bs-parent="#featFaq"
                                        >
                                            <div className="accordion-body">
                                                Tap the heart icon on any listing to keep your
                                                favourite properties organized in one place for easy
                                                comparison.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h3 className="accordion-header">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#featFaq3"
                                                aria-expanded="false"
                                                aria-controls="featFaq3"
                                            >
                                                Is SpeddyProp available on both iOS and Android?
                                            </button>
                                        </h3>
                                        <div
                                            id="featFaq3"
                                            className="accordion-collapse collapse"
                                            data-bs-parent="#featFaq"
                                        >
                                            <div className="accordion-body">
                                                Yes, SpeddyProp is built for mobile and will be
                                                available via the Apple App Store and Google Play.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= 13. DOWNLOAD SPEDDYPROP CTA ================= */}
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
                                    <a
                                        className="store-btn store-btn--yellow"
                                        href="#"
                                        data-store="ios"
                                        rel="noopener"
                                    >
                                        <i className="fa-brands fa-apple" aria-hidden="true" />
                                        <span>
                                            <small data-i18n="store.download_on">
                                                Download on the
                                            </small>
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
    )
}

export default Features
