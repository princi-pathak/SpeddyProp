import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <>
                {/* ================= HERO ================= */}
                <section
                    className="hero"
                    id="home"
                    aria-roledescription="carousel"
                    aria-label="SpeddyProp highlights"
                >
                    <div className="hero-slides" id="heroSlides">
                        {/* Slide 1 */}
                        <div
                            className="hero-slide is-active"
                            aria-roledescription="slide"
                            aria-label="1 of 3"
                        >
                            <div className="container hero-content">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <span className="hero-eyebrow" data-hero="item">
                                            <i className="fa-solid fa-sparkles" aria-hidden="true" />
                                            <span data-i18n="hero.slide1_eyebrow">
                                                AI-POWERED REAL STATE METASEARCH ENGINE
                                            </span>
                                        </span>
                                        <h1 data-hero="item" data-i18n-html="hero.slide1_title">
                                            Find Your <em>Place</em> in the World
                                        </h1>
                                        <p
                                            className="hero-text"
                                            data-hero="item"
                                            data-i18n="hero.slide1_desc"
                                        >
                                            Discover a smarter way to explore real estate with SpeddyProp.
                                            Your next property search starts here.
                                        </p>
                                        <div className="hero-actions" data-hero="item">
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
                                                className="store-btn store-btn--navy"
                                                href="#"
                                                data-store="android"
                                                rel="noopener"
                                            >
                                                <i
                                                    className="fa-brands fa-google-play"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    <small data-i18n="store.get_it_on">Get it on</small>
                                                    <strong>Google Play</strong>
                                                </span>
                                            </a>
                                        </div>
                                        <p
                                            className="hero-tagline"
                                            data-hero="item"
                                            data-i18n-html="hero.tagline"
                                        >
                                            FIND <b>|</b> MATCH <b>|</b> MOVE
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="hero-media">
                                <img
                                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=70"
                                    alt="Modern luxury home with a pool at dusk"
                                    width={1400}
                                    height={1200}
                                    fetchpriority="high"
                                />
                            </div>
                        </div>
                        {/* Slide 2 */}
                        <div
                            className="hero-slide"
                            aria-roledescription="slide"
                            aria-label="2 of 3"
                        >
                            <div className="container hero-content">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <span className="hero-eyebrow" data-hero="item">
                                            <i className="fa-solid fa-house" aria-hidden="true" />
                                            <span data-i18n="hero.slide2_eyebrow">Match</span>
                                        </span>
                                        <h1 data-hero="item" data-i18n-html="hero.slide2_title">
                                            Properties That <em>Match</em> Your Life
                                        </h1>
                                        <p
                                            className="hero-text"
                                            data-hero="item"
                                            data-i18n="hero.slide2_desc"
                                        >
                                            Browse homes and compare what matters to you, right from your
                                            phone.
                                        </p>
                                        <div className="hero-actions" data-hero="item">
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
                                                className="store-btn store-btn--navy"
                                                href="#"
                                                data-store="android"
                                                rel="noopener"
                                            >
                                                <i
                                                    className="fa-brands fa-google-play"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    <small data-i18n="store.get_it_on">Get it on</small>
                                                    <strong>Google Play</strong>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="hero-media">
                                <img
                                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=70"
                                    alt="Contemporary residential house with large windows"
                                    width={1400}
                                    height={1200}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                        {/* Slide 3 */}
                        <div
                            className="hero-slide"
                            aria-roledescription="slide"
                            aria-label="3 of 3"
                        >
                            <div className="container hero-content">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <span className="hero-eyebrow" data-hero="item">
                                            <i className="fa-solid fa-house" aria-hidden="true" />
                                            <span data-i18n="hero.slide3_eyebrow">Move</span>
                                        </span>
                                        <h1 data-hero="item" data-i18n-html="hero.slide3_title">
                                            Ready to <em>Move</em>? We Are Too
                                        </h1>
                                        <p
                                            className="hero-text"
                                            data-hero="item"
                                            data-i18n="hero.slide3_desc"
                                        >
                                            From the first search to the next step, SpeddyProp keeps your
                                            property journey simple.
                                        </p>
                                        <div className="hero-actions" data-hero="item">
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
                                                className="store-btn store-btn--navy"
                                                href="#"
                                                data-store="android"
                                                rel="noopener"
                                            >
                                                <i
                                                    className="fa-brands fa-google-play"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    <small data-i18n="store.get_it_on">Get it on</small>
                                                    <strong>Google Play</strong>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="hero-media">
                                <img
                                    src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=70"
                                    alt="Elegant villa with a garden and pool"
                                    width={1400}
                                    height={1200}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Thumbnail controls (shown by JS) */}
                    <div className="hero-controls" id="heroControls" hidden="">
                        <button
                            type="button"
                            className="hero-thumb is-active"
                            aria-label="Show slide 1"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=200&q=60"
                                alt=""
                                width={76}
                                height={56}
                                loading="lazy"
                            />
                        </button>
                        <button type="button" className="hero-thumb" aria-label="Show slide 2">
                            <img
                                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=200&q=60"
                                alt=""
                                width={76}
                                height={56}
                                loading="lazy"
                            />
                        </button>
                        <button type="button" className="hero-thumb" aria-label="Show slide 3">
                            <img
                                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=200&q=60"
                                alt=""
                                width={76}
                                height={56}
                                loading="lazy"
                            />
                        </button>
                    </div>
                </section>
                {/* ================= ABOUT ================= */}
                <section className="about section-pad" id="about">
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
                                <span className="eyebrow" data-i18n="about.eyebrow">
                                    About SpeddyProp
                                </span>
                                <h2 className="section-title" data-i18n="about.title">
                                    A smarter, faster way to explore property.
                                </h2>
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
                                <a className="btn-brand btn-navy mt-4" href="#download">
                                    <span data-i18n="about.cta">Get the App</span>{" "}
                                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
                {/* ================= FEATURES ================= */}
                <section className="section-pad features" id="features">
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
                        <div className="row align-items-end g-4 mb-5" data-reveal="">
                            <div className="col-lg-6">
                                <span className="eyebrow" data-i18n="features.eyebrow">
                                    Key Features
                                </span>
                                <h2 className="section-title mb-0" data-i18n="features.title">
                                    Everything you need to find your place.
                                </h2>
                            </div>
                            <div className="col-lg-5 offset-lg-1">
                                <p className="section-lead mb-0" data-i18n="features.lead">
                                    Simple tools that keep your property search clear and organised.
                                </p>
                            </div>
                        </div>
                        <div className="row g-4">
                            <div className="col-md-6" data-feature="">
                                <article className="feature-card">
                                    <div className="feature-icon">
                                        <img src="./assets/img/search.png" alt="" />
                                    </div>
                                    <div>
                                        <h3 data-i18n="features.card1_title">Discover Properties</h3>
                                        <p data-i18n="features.card1_desc">
                                            Browse available properties in a clean, easy-to-use app.
                                        </p>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6" data-feature="">
                                <article className="feature-card">
                                    <div className="feature-icon">
                                        <img src="./assets/img/property.png" alt="" />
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
                                        <img src="./assets/img/route.png" alt="" />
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
                                        <img src="./assets/img/mobile.png" alt="" />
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
                {/* ================= APP PREVIEW ================= */}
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
                                        <h3 data-i18n="preview.card3_title">Smart property search</h3>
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
                                                <small data-i18n="preview.phone_welcome">Welcome</small>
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
                                                        color: "inherit",
                                                        fontSize: "inherit",
                                                        margin: 0
                                                    }}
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
                                                <b data-i18n="preview.listing1_title">
                                                    Luxury Pool Residence
                                                </b>
                                                <div className="ps-meta" style={{ padding: 0 }}>
                                                    <span>
                                                        <i className="fa-solid fa-bed" aria-hidden="true" />5
                                                    </span>
                                                    <span>
                                                        <i className="fa-solid fa-bath" aria-hidden="true" />4
                                                    </span>
                                                    <span>
                                                        <i
                                                            className="fa-solid fa-ruler-combined"
                                                            aria-hidden="true"
                                                        />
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
                                                    3 bed · 2 bath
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
                                        <h3 data-i18n="preview.card5_title">Save your favourites</h3>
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
                {/* ================= HOW IT WORKS ================= */}
                <section className="section-pad hiw" id="how">
                    <div className="container">
                        <div className="text-center mx-auto mb-5 head-narrow" data-reveal="">
                            <span className="eyebrow" data-i18n="hiw.eyebrow">
                                How It Works
                            </span>
                            <h2 className="section-title" data-i18n="hiw.title">
                                Three simple steps.
                            </h2>
                        </div>
                        <div className="row g-4 g-lg-5 hiw-row">
                            <div className="col-md-4 hiw-col" data-step="">
                                <div className="step hiw-step">
                                    <span className="hiw-ghost" aria-hidden="true">
                                        01
                                    </span>
                                    <span className="hiw-icon" aria-hidden="true">
                                        <i className="fa-solid fa-download" />
                                    </span>
                                    <span className="hiw-label" data-i18n="hiw.step1_label">
                                        Step 01
                                    </span>
                                    <h3 data-i18n="hiw.step1_title">Download the App</h3>
                                    <p data-i18n="hiw.step1_desc">
                                        Get SpeddyProp from the App Store or Google Play.
                                    </p>
                                </div>
                                <span className="hiw-arrow" aria-hidden="true">
                                    <i className="fa-solid fa-angles-right" />
                                </span>
                            </div>
                            <div className="col-md-4 hiw-col" data-step="">
                                <div className="step hiw-step">
                                    <span className="hiw-ghost" aria-hidden="true">
                                        02
                                    </span>
                                    <span className="hiw-icon" aria-hidden="true">
                                        <i className="fa-solid fa-magnifying-glass-location" />
                                    </span>
                                    <span className="hiw-label" data-i18n="hiw.step2_label">
                                        Step 02
                                    </span>
                                    <h3 data-i18n="hiw.step2_title">Explore Properties</h3>
                                    <p data-i18n="hiw.step2_desc">
                                        Browse available property information in the app.
                                    </p>
                                </div>
                                <span className="hiw-arrow" aria-hidden="true">
                                    <i className="fa-solid fa-angles-right" />
                                </span>
                            </div>
                            <div className="col-md-4 hiw-col" data-step="">
                                <div className="step hiw-step">
                                    <span className="hiw-ghost" aria-hidden="true">
                                        03
                                    </span>
                                    <span className="hiw-icon" aria-hidden="true">
                                        <i className="fa-solid fa-key" />
                                    </span>
                                    <span className="hiw-label" data-i18n="hiw.step3_label">
                                        Step 03
                                    </span>
                                    <h3 data-i18n="hiw.step3_title">Take the Next Step</h3>
                                    <p data-i18n="hiw.step3_desc">
                                        Continue with the next step supported by the app.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* ================= FINAL CTA ================= */}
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
                                <div className="cta-list">
                                    <div className="cta-item">
                                        <span className="cta-icon">
                                            <i
                                                className="fa-solid fa-magnifying-glass-location"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <div>
                                            <h3 data-i18n="cta.item1_title">Discover Properties</h3>
                                            <p data-i18n="cta.item1_desc">
                                                Browse available properties in a clean, easy-to-use app.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="cta-item">
                                        <span className="cta-icon">
                                            <i className="fa-solid fa-circle-info" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 data-i18n="cta.item2_title">Explore Details</h3>
                                            <p data-i18n="cta.item2_desc">
                                                View the key information for each property in one place.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="cta-item">
                                        <span className="cta-icon">
                                            <i className="fa-solid fa-key" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 data-i18n="cta.item3_title">Take the Next Step</h3>
                                            <p data-i18n="cta.item3_desc">
                                                Continue with the next step supported by the app.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="cta-actions">
                                    <a
                                        className="store-btn store-btn--yellow"
                                        href="#"
                                        data-store="ios"
                                        rel="noopener"
                                    >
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
                {/* ================= BLOG ================= */}
                <section className="section-pad blog" id="blog">
                    <div className="container">
                        <div className="blog-head" data-reveal="">
                            <div>
                                <span className="eyebrow" data-i18n="blog.eyebrow">
                                    From the Blog
                                </span>
                                <h2 className="section-title mb-0" data-i18n-html="blog.title">
                                    Ideas for your <em>next move.</em>
                                </h2>
                            </div>
                            <Link className="blog-all" to="/blog">
                                <span data-i18n="blog.view_all">View all articles</span>{" "}
                                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="row g-4 g-xl-5 align-items-stretch">
                            <div className="col-lg-7" data-reveal="left">
                                <Link className="blog-feature" to="/blog-details">
                                    <img
                                        src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=65"
                                        alt=""
                                        width={1200}
                                        height={900}
                                        loading="lazy"
                                    />
                                    <span className="blog-feature-body">
                                        <span className="blog-tag" data-i18n="blog.feat_tag">
                                            Home Search
                                        </span>
                                        <strong
                                            className="blog-feature-title"
                                            data-i18n="blog.feat_title"
                                        >
                                            How to compare properties and choose the one that fits your
                                            life
                                        </strong>
                                        <span className="blog-meta">
                                            <span>
                                                <i className="fa-regular fa-calendar" aria-hidden="true" />
                                                <span data-i18n="blog.feat_date">12 Oct 2026</span>
                                            </span>
                                            <span>
                                                <i className="fa-regular fa-clock" aria-hidden="true" />
                                                <span data-i18n="blog.feat_time">6 min read</span>
                                            </span>
                                        </span>
                                    </span>
                                    <span className="blog-go" aria-hidden="true">
                                        <i className="fa-solid fa-arrow-right" />
                                    </span>
                                </Link>
                            </div>
                            <div className="col-lg-5" data-reveal="right">
                                <div className="blog-list">
                                    <Link className="blog-item" to="/blog-details">
                                        <img
                                            src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=400&q=65"
                                            alt=""
                                            width={400}
                                            height={400}
                                            loading="lazy"
                                        />
                                        <span className="blog-item-body">
                                            <span className="blog-cat" data-i18n="blog.item1_tag">
                                                Moving Tips
                                            </span>
                                            <strong data-i18n="blog.item1_title">
                                                A simple checklist for moving into a new home
                                            </strong>
                                            <span className="blog-meta">
                                                <span data-i18n="blog.item1_date">04 Oct 2026</span>
                                                <span data-i18n="blog.item1_time">5 min read</span>
                                            </span>
                                        </span>
                                    </Link>
                                    <Link className="blog-item" to="/blog-details">
                                        <img
                                            src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=65"
                                            alt=""
                                            width={400}
                                            height={400}
                                            loading="lazy"
                                        />
                                        <span className="blog-item-body">
                                            <span className="blog-cat" data-i18n="blog.item2_tag">
                                                Guides
                                            </span>
                                            <strong data-i18n="blog.item2_title">
                                                What to look for when viewing a property
                                            </strong>
                                            <span className="blog-meta">
                                                <span data-i18n="blog.item2_date">28 Sep 2026</span>
                                                <span data-i18n="blog.item2_time">4 min read</span>
                                            </span>
                                        </span>
                                    </Link>
                                    <Link className="blog-item" to="/blog-details">
                                        <img
                                            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=65"
                                            alt=""
                                            width={400}
                                            height={400}
                                            loading="lazy"
                                        />
                                        <span className="blog-item-body">
                                            <span className="blog-cat" data-i18n="blog.item3_tag">
                                                Renting
                                            </span>
                                            <strong data-i18n="blog.item3_title">
                                                Questions to ask before you sign a rental agreement
                                            </strong>
                                            <span className="blog-meta">
                                                <span data-i18n="blog.item3_date">19 Sep 2026</span>
                                                <span data-i18n="blog.item3_time">5 min read</span>
                                            </span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
        </>

    )
}

export default Home