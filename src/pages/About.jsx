import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <>
            {/* ================= 1. CREATIVE BREADCRUMB BANNER ================= */}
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
                        <span data-i18n="nav.about">About</span>
                    </nav>
                    <span className="eyebrow" data-i18n="about.eyebrow">
                        About SpeddyProp
                    </span>
                    <h1>
                        A smarter, faster way to <em>explore property.</em>
                    </h1>
                    <p className="section-lead">
                        Built as an AI-powered real estate metasearch mobile app to help you
                        find, match, and move into your next property with confidence.
                    </p>
                </div>
            </section>

            {/* ================= 2. ABOUT SPEDDYPROP – INTRODUCTION ================= */}
            <section className="section-pad">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6" data-reveal="left">
                            <div className="about-media">
                                <img
                                    className="main-img"
                                    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=70"
                                    alt="Bright modern living room interior"
                                    width={1000}
                                    height={1250}
                                    loading="lazy"
                                />
                                <img
                                    className="about-img-2"
                                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=70"
                                    alt="Modern home exterior"
                                    width={600}
                                    height={600}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6" data-reveal="right">
                            <span className="eyebrow">Who We Are</span>
                            <h2 className="section-title">Designed for mobile property seekers.</h2>
                            <p className="section-lead" data-i18n="about.lead">
                                SpeddyProp is a real estate mobile app designed to make finding
                                your next home simple, quick and convenient.
                            </p>
                            <ul className="check-list">
                                <li>
                                    <i className="fa-solid fa-check" aria-hidden="true" />
                                    <span data-i18n="about.check1">
                                        Built for mobile, so you can search anywhere
                                    </span>
                                </li>
                                <li>
                                    <i className="fa-solid fa-check" aria-hidden="true" />
                                    <span data-i18n="about.check2">
                                        Clear, easy-to-scan property information
                                    </span>
                                </li>
                                <li>
                                    <i className="fa-solid fa-check" aria-hidden="true" />
                                    <span data-i18n="about.check3">
                                        A simple journey from search to move
                                    </span>
                                </li>
                            </ul>
                            <Link className="btn-brand btn-navy mt-4" to="/features">
                                Explore Features{' '}
                                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 3. OUR STORY – BRAND BACKGROUND ================= */}
            <section className="section-pad surface-soft">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 order-lg-2" data-reveal="right">
                            <div className="split-media">
                                <img
                                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=75"
                                    alt="Contemporary residential house with large windows"
                                    width={1100}
                                    height={825}
                                    loading="lazy"
                                />
                                <span className="media-badge">
                                    <i className="fa-solid fa-location-dot" aria-hidden="true" />{' '}
                                    FIND | MATCH | MOVE
                                </span>
                            </div>
                        </div>
                        <div className="col-lg-6 order-lg-1" data-reveal="left">
                            <span className="eyebrow">Our Story</span>
                            <h2 className="section-title">
                                Turning scattered searches into one clear path.
                            </h2>
                            <p className="section-lead">
                                Searching for a home often means jumping across disconnected
                                websites, losing track of listings, and re-entering the same
                                filters.
                            </p>
                            <p className="text-muted mt-3">
                                SpeddyProp was created to bring clarity back to the
                                experience—giving you one organized mobile space where you can
                                discover properties, review essential details, and keep your
                                favourites close at hand.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 4. OUR MISSION & VISION ================= */}
            <section className="section-pad">
                <div className="container">
                    <div className="section-rule" aria-hidden="true" data-reveal="">
                        <span className="sr-line sr-line--l" />
                        <span className="sr-diamond sr-diamond--sm" />
                        <span className="sr-diamond" />
                        <span className="sr-badge">
                            <svg>
                                <use href="#sp-mark" />
                            </svg>
                        </span>
                        <span className="sr-diamond" />
                        <span className="sr-diamond sr-diamond--sm" />
                        <span className="sr-line sr-line--r" />
                    </div>

                    <div className="text-center mx-auto mb-5 head-narrow" data-reveal="">
                        <span className="eyebrow">Purpose</span>
                        <h2 className="section-title">Our Mission &amp; Vision</h2>
                        <p className="section-lead mx-auto">
                            Every product decision at SpeddyProp is guided by making property
                            exploration clearer and faster on mobile.
                        </p>
                    </div>

                    <div className="row g-4">
                        <div className="col-lg-6" data-reveal="left">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-compass" aria-hidden="true" />
                                </div>
                                <h3>Our Mission</h3>
                                <p>
                                    Simplify how people discover and compare homes by delivering
                                    structured property details, intuitive search tools, and a
                                    smooth mobile-first workflow from first tap to move-in.
                                </p>
                            </article>
                        </div>
                        <div className="col-lg-6" data-reveal="right">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-eye" aria-hidden="true" />
                                </div>
                                <h3>Our Vision</h3>
                                <p>
                                    Empower every buyer and renter to find a place that genuinely
                                    fits their life—without clutter, confusion, or wasted time.
                                </p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 5. WHY SPEDDYPROP? ================= */}
            <section className="section-pad surface-navy">
                <div className="container">
                    <div className="row align-items-end g-4 mb-5" data-reveal="">
                        <div className="col-lg-6">
                            <span className="eyebrow eyebrow--light">Why SpeddyProp?</span>
                            <h2 className="section-title mb-0">
                                Built around speed, clarity, and convenience.
                            </h2>
                        </div>
                        <div className="col-lg-5 offset-lg-1">
                            <p className="section-lead mb-0">
                                Everything you need to narrow down options and stay
                                organized—right in your pocket.
                            </p>
                        </div>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-6 col-lg-3" data-feature="">
                            <article className="sp-card sp-card--dark">
                                <div className="sp-card-icon">
                                    <i
                                        className="fa-solid fa-magnifying-glass-location"
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3>Focused Discovery</h3>
                                <p>
                                    Browse houses and apartments in a clean, distraction-free
                                    mobile feed.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-6 col-lg-3" data-feature="">
                            <article className="sp-card sp-card--dark">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-sliders" aria-hidden="true" />
                                </div>
                                <h3>Search Your Way</h3>
                                <p>
                                    Filter by location and property type in just a few quick
                                    taps.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-6 col-lg-3" data-feature="">
                            <article className="sp-card sp-card--dark">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-circle-info" aria-hidden="true" />
                                </div>
                                <h3>All Key Details</h3>
                                <p>
                                    View bedrooms, bathrooms, and highlights together in one
                                    place.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-6 col-lg-3" data-feature="">
                            <article className="sp-card sp-card--dark">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-heart" aria-hidden="true" />
                                </div>
                                <h3>Saved Favourites</h3>
                                <p>
                                    Keep the properties you like most ready whenever you want to
                                    revisit.
                                </p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 6. OUR CORE VALUES ================= */}
            <section className="section-pad">
                <div className="container">
                    <div className="text-center mx-auto mb-5 head-narrow" data-reveal="">
                        <span className="eyebrow">Core Values</span>
                        <h2 className="section-title">Principles we stand behind.</h2>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4" data-reveal="">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-layer-group" aria-hidden="true" />
                                </div>
                                <h3>Clarity First</h3>
                                <p>
                                    We present property specifications cleanly so you can compare
                                    options at a glance.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-4" data-reveal="">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-bolt" aria-hidden="true" />
                                </div>
                                <h3>Everyday Speed</h3>
                                <p>
                                    Fast navigation and lightweight screens built for real-world
                                    mobile browsing.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-4" data-reveal="">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-handshake" aria-hidden="true" />
                                </div>
                                <h3>User-Centred Support</h3>
                                <p>
                                    Practical guides, bilingual access (EN/ES), and responsive
                                    support whenever you need it.
                                </p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 7. SMARTER PROPERTY DISCOVERY – PLATFORM BENEFITS ================= */}
            <section className="section-pad surface-soft">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6" data-reveal="left">
                            <div className="split-media split-media--tall">
                                <img
                                    src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1100&q=75"
                                    alt="Elegant villa with a garden and pool"
                                    width={1100}
                                    height={1210}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6" data-reveal="right">
                            <span className="eyebrow">Platform Benefits</span>
                            <h2 className="section-title">
                                Smarter property discovery on your schedule.
                            </h2>
                            <p className="section-lead">
                                Whether you are commuting, touring neighbourhoods, or relaxing
                                at home, SpeddyProp keeps your search moving.
                            </p>
                            <div className="row g-3 mt-3">
                                <div className="col-sm-6">
                                    <div className="sp-card p-3">
                                        <h3 className="h6 mb-1">Unified Browsing</h3>
                                        <p className="small">
                                            Explore homes and apartments without juggling
                                            multiple browser tabs.
                                        </p>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="sp-card p-3">
                                        <h3 className="h6 mb-1">Side-by-Side Clarity</h3>
                                        <p className="small">
                                            Scan key property specs consistently across every
                                            card.
                                        </p>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="sp-card p-3">
                                        <h3 className="h6 mb-1">Bilingual Ready</h3>
                                        <p className="small">
                                            Switch effortlessly between English and Spanish.
                                        </p>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="sp-card p-3">
                                        <h3 className="h6 mb-1">Clear Next Steps</h3>
                                        <p className="small">
                                            Move smoothly from browsing listings to taking
                                            action.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 8. HOW WE MAKE PROPERTY SEARCH EASIER ================= */}
            <section className="section-pad">
                <div className="container">
                    <div className="row align-items-end g-4 mb-5" data-reveal="">
                        <div className="col-lg-6">
                            <span className="eyebrow">Simplified Workflow</span>
                            <h2 className="section-title mb-0">
                                How we make property search <em>easier.</em>
                            </h2>
                        </div>
                        <div className="col-lg-5 offset-lg-1">
                            <p className="section-lead mb-0">
                                Three focused moments—from setting your preferences to saving
                                your favourite homes and taking the next step.
                            </p>
                        </div>
                    </div>

                    <div className="row align-items-center g-5 wf-grid">
                        <div className="col-lg-7">
                            <div className="wf-steps">
                                <article className="wf-step" data-step="">
                                    <div className="wf-badge" aria-hidden="true">
                                        <i className="fa-solid fa-sliders" />
                                        <span>01</span>
                                    </div>
                                    <div>
                                        <span className="wf-tag">Find</span>
                                        <h3>Start with what matters to you</h3>
                                        <p>
                                            Choose your preferred location and property
                                            category—houses, apartments, or all available
                                            listings—in seconds.
                                        </p>
                                    </div>
                                </article>

                                <article className="wf-step" data-step="">
                                    <div className="wf-badge" aria-hidden="true">
                                        <i className="fa-solid fa-layer-group" />
                                        <span>02</span>
                                    </div>
                                    <div>
                                        <span className="wf-tag">Compare</span>
                                        <h3>Review clean, structured property cards</h3>
                                        <p>
                                            Every property highlights photos, bedroom and
                                            bathroom counts, and essential details without
                                            visual clutter.
                                        </p>
                                    </div>
                                </article>

                                <article className="wf-step" data-step="">
                                    <div className="wf-badge" aria-hidden="true">
                                        <i className="fa-solid fa-heart" />
                                        <span>03</span>
                                    </div>
                                    <div>
                                        <span className="wf-tag">Move</span>
                                        <h3>Save favourites and take the next step</h3>
                                        <p>
                                            Shortlist your top homes and follow the next step
                                            supported directly inside the SpeddyProp app.
                                        </p>
                                    </div>
                                </article>
                            </div>
                        </div>

                        <div className="col-lg-5" data-reveal="right">
                            <div className="wf-visual">
                                <div className="wf-chip-bar" aria-hidden="true">
                                    <span className="wf-chip is-on">All</span>
                                    <span className="wf-chip">Houses</span>
                                    <span className="wf-chip">Apartments</span>
                                </div>
                                <div className="wf-visual-photo">
                                    <img
                                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75"
                                        alt="Modern residence featured in SpeddyProp"
                                        width={900}
                                        height={560}
                                        loading="lazy"
                                    />
                                </div>
                                <div className="wf-mini-card">
                                    <div>
                                        <strong>Luxury Pool Residence</strong>
                                        <small>5 bed &middot; 4 bath &middot; Pool</small>
                                    </div>
                                    <span className="wf-mini-heart" aria-hidden="true">
                                        <i className="fa-solid fa-heart" />
                                    </span>
                                </div>
                                <div className="d-grid mt-3">
                                    <Link className="btn-brand btn-yellow" to="/how-it-works">
                                        See Full 5-Step Journey{' '}
                                        <i
                                            className="fa-solid fa-arrow-right"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 9. OUR COMMITMENT TO USERS ================= */}
            <section className="section-pad surface-offwhite">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7" data-reveal="left">
                            <span className="eyebrow">Our Commitment</span>
                            <h2 className="section-title">
                                Respectful, transparent, and continuously improving.
                            </h2>
                            <p className="section-lead">
                                We are committed to keeping SpeddyProp intuitive, fast, and
                                helpful at every stage of your property search.
                            </p>
                            <p className="text-muted mt-3">
                                Have feedback or questions? Our team in Santo Domingo is always
                                glad to hear from users and partners.
                            </p>
                            <div className="d-flex flex-wrap gap-3 mt-4">
                                <Link className="btn-brand btn-navy" to="/contact">
                                    Get in Touch{' '}
                                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                                </Link>
                                <Link className="btn-brand btn-yellow" to="/help">
                                    Visit Help Centre{' '}
                                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-5" data-reveal="right">
                            <div className="split-media">
                                <img
                                    src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=75"
                                    alt="Welcoming modern living room interior"
                                    width={900}
                                    height={675}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 10. DOWNLOAD APP CTA ================= */}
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

export default About
