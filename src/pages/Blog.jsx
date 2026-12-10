import React from 'react'
import { Link } from 'react-router-dom'

const Blog = () => {
    return (
        <>
                {/* ================= 1. CREATIVE BREADCRUMB BANNER ================= */}
                <section
                    className="page-hero"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=75')",
                    }}
                >
                    <div className="container">
                        <nav className="page-breadcrumb" aria-label="Breadcrumb">
                            <Link to="/" data-i18n="nav.home">
                                Home
                            </Link>
                            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
                            <span data-i18n="nav.blog">Blog</span>
                        </nav>
                        <span className="eyebrow" data-i18n="blog.eyebrow">
                            From the Blog
                        </span>
                        <h1>
                            Ideas for your <em>next move.</em>
                        </h1>
                        <p className="section-lead">
                            Practical guides, checklists, and insights to help you compare
                            properties and plan your move with clarity.
                        </p>
                    </div>
                </section>

                {/* ================= 2. BLOG EDITORIAL INTRO & 3. FEATURED ARTICLE ================= */}
                <section className="section-pad">
                    <div className="container">
                        <div className="row align-items-end g-4 mb-5" data-reveal="">
                            <div className="col-lg-6">
                                <span className="eyebrow">Featured Story</span>
                                <h2 className="section-title mb-0">
                                    Editorial picks for smarter home hunting.
                                </h2>
                            </div>
                            <div className="col-lg-5 offset-lg-1">
                                <p className="section-lead mb-0">
                                    Read step-by-step advice covering property comparisons,
                                    viewings, and rental agreements.
                                </p>
                            </div>
                        </div>

                        <article className="blog-featured-split" data-reveal="">
                            <div className="row g-0 align-items-stretch">
                                <div className="col-lg-6">
                                    <div className="blog-featured-media">
                                        <img
                                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=75"
                                            alt="Keys and modern home exterior"
                                            width={1200}
                                            height={800}
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="blog-featured-content">
                                        <span className="blog-tag" data-i18n="blog.feat_tag">
                                            Home Search
                                        </span>
                                        <h2 className="h2 mb-0" data-i18n="blog.feat_title">
                                            How to compare properties and choose the one that fits
                                            your life
                                        </h2>
                                        <p className="text-muted mb-0">
                                            Choosing between promising homes gets much easier when
                                            you separate daily essentials from nice-to-haves and
                                            compare total monthly costs side by side.
                                        </p>
                                        <div className="blog-meta text-muted">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.feat_date">12 Oct 2026</span>
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.feat_time">6 min read</span>
                                            </span>
                                        </div>
                                        <div>
                                            <Link
                                                className="btn-brand btn-navy mt-2"
                                                to="/blog-details"
                                            >
                                                Read Full Article{' '}
                                                <i
                                                    className="fa-solid fa-arrow-right"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* ================= 4. LATEST ARTICLES & 5. CATEGORIES ================= */}
                <section className="section-pad surface-soft" id="blogGridSection">
                    <div className="container">
                        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
                            <div>
                                <span className="eyebrow">Latest Articles</span>
                                <h2 className="section-title mb-0">Browse by topic.</h2>
                            </div>
                        </div>

                        <div
                            className="filter-pills"
                            role="group"
                            aria-label="Filter articles by category"
                        >
                            <button
                                type="button"
                                className="filter-pill is-active"
                                data-blog-filter="all"
                            >
                                All Articles
                            </button>
                            <button
                                type="button"
                                className="filter-pill"
                                data-blog-filter="home-search"
                            >
                                Home Search
                            </button>
                            <button
                                type="button"
                                className="filter-pill"
                                data-blog-filter="moving-tips"
                            >
                                Moving Tips
                            </button>
                            <button
                                type="button"
                                className="filter-pill"
                                data-blog-filter="guides"
                            >
                                Property Guides
                            </button>
                            <button
                                type="button"
                                className="filter-pill"
                                data-blog-filter="renting"
                            >
                                Renting
                            </button>
                            <button
                                type="button"
                                className="filter-pill"
                                data-blog-filter="insights"
                            >
                                Real Estate Insights
                            </button>
                        </div>

                        <div className="row g-4">
                            <div className="col-md-6 col-lg-4" data-blog-cat="home-search">
                                <Link className="blog-grid-card" to="/blog-details">
                                    <div className="blog-grid-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=65"
                                            alt="Keys and modern house model"
                                            width={900}
                                            height={560}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="blog-grid-body">
                                        <span className="blog-cat" data-i18n="blog.feat_tag">
                                            Home Search
                                        </span>
                                        <h3 data-i18n="blog.feat_title">
                                            How to compare properties and choose the one that fits
                                            your life
                                        </h3>
                                        <p>
                                            A clear framework for weighing location, layout, and
                                            daily commute before deciding.
                                        </p>
                                        <span className="blog-read-more">
                                            Read More{' '}
                                            <i
                                                className="fa-solid fa-arrow-right"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="blog-meta">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.feat_date">12 Oct 2026</span>
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.feat_time">6 min read</span>
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            </div>

                            <div className="col-md-6 col-lg-4" data-blog-cat="moving-tips">
                                <Link className="blog-grid-card" to="/blog-details">
                                    <div className="blog-grid-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=65"
                                            alt="Bright living space"
                                            width={900}
                                            height={560}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="blog-grid-body">
                                        <span className="blog-cat" data-i18n="blog.item1_tag">
                                            Moving Tips
                                        </span>
                                        <h3 data-i18n="blog.item1_title">
                                            A simple checklist for moving into a new home
                                        </h3>
                                        <p>
                                            Stay organized from packing week to move-in day with a
                                            practical checklist.
                                        </p>
                                        <span className="blog-read-more">
                                            Read More{' '}
                                            <i
                                                className="fa-solid fa-arrow-right"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="blog-meta">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.item1_date">04 Oct 2026</span>
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.item1_time">5 min read</span>
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            </div>

                            <div className="col-md-6 col-lg-4" data-blog-cat="guides">
                                <Link className="blog-grid-card" to="/blog-details">
                                    <div className="blog-grid-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=65"
                                            alt="Modern kitchen interior"
                                            width={900}
                                            height={560}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="blog-grid-body">
                                        <span className="blog-cat">Property Guides</span>
                                        <h3 data-i18n="blog.item2_title">
                                            What to look for when viewing a property
                                        </h3>
                                        <p>
                                            Key details to inspect during a walkthrough, from
                                            natural light to storage and utilities.
                                        </p>
                                        <span className="blog-read-more">
                                            Read More{' '}
                                            <i
                                                className="fa-solid fa-arrow-right"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="blog-meta">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.item2_date">28 Sep 2026</span>
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.item2_time">4 min read</span>
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            </div>

                            <div className="col-md-6 col-lg-4" data-blog-cat="renting">
                                <Link className="blog-grid-card" to="/blog-details">
                                    <div className="blog-grid-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=65"
                                            alt="Modern apartment interior"
                                            width={900}
                                            height={560}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="blog-grid-body">
                                        <span className="blog-cat" data-i18n="blog.item3_tag">
                                            Renting
                                        </span>
                                        <h3 data-i18n="blog.item3_title">
                                            Questions to ask before you sign a rental agreement
                                        </h3>
                                        <p>
                                            Clarify maintenance, lease terms, and included utilities
                                            before committing to a lease.
                                        </p>
                                        <span className="blog-read-more">
                                            Read More{' '}
                                            <i
                                                className="fa-solid fa-arrow-right"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="blog-meta">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.item3_date">19 Sep 2026</span>
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                <span data-i18n="blog.item3_time">5 min read</span>
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            </div>

                            <div className="col-md-6 col-lg-4" data-blog-cat="insights">
                                <Link className="blog-grid-card" to="/blog-details">
                                    <div className="blog-grid-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=65"
                                            alt="Contemporary residence exterior"
                                            width={900}
                                            height={560}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="blog-grid-body">
                                        <span className="blog-cat">Real Estate Insights</span>
                                        <h3>
                                            Evaluating neighbourhood convenience before your next
                                            move
                                        </h3>
                                        <p>
                                            How transit links, green spaces, and daily amenities
                                            shape long-term comfort.
                                        </p>
                                        <span className="blog-read-more">
                                            Read More{' '}
                                            <i
                                                className="fa-solid fa-arrow-right"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="blog-meta">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                10 Sep 2026
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                4 min read
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            </div>

                            <div className="col-md-6 col-lg-4" data-blog-cat="home-search">
                                <Link className="blog-grid-card" to="/blog-details">
                                    <div className="blog-grid-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=65"
                                            alt="Modern home exterior"
                                            width={900}
                                            height={560}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="blog-grid-body">
                                        <span className="blog-cat">Home Search</span>
                                        <h3>Organizing your property shortlist on mobile</h3>
                                        <p>
                                            Keep your favourite homes structured so viewings and
                                            follow-ups stay effortless.
                                        </p>
                                        <span className="blog-read-more">
                                            Read More{' '}
                                            <i
                                                className="fa-solid fa-arrow-right"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="blog-meta">
                                            <span>
                                                <i
                                                    className="fa-regular fa-calendar"
                                                    aria-hidden="true"
                                                />{' '}
                                                02 Sep 2026
                                            </span>
                                            <span>
                                                <i
                                                    className="fa-regular fa-clock"
                                                    aria-hidden="true"
                                                />{' '}
                                                3 min read
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* ================= 9. PAGINATION ================= */}
                        <nav className="sp-pagination" aria-label="Blog pagination">
                            <button
                                type="button"
                                className="sp-page-btn is-active"
                                data-blog-page="1"
                                aria-label="Page 1"
                            >
                                1
                            </button>
                            <button
                                type="button"
                                className="sp-page-btn"
                                data-blog-page="2"
                                aria-label="Page 2"
                            >
                                2
                            </button>
                            <button
                                type="button"
                                className="sp-page-btn"
                                data-blog-page="next"
                                aria-label="Next page"
                            >
                                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                            </button>
                        </nav>
                    </div>
                </section>

                {/* ================= 6. POPULAR ARTICLES & 7. RECENT ARTICLES ================= */}
                <section className="section-pad">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-6" data-reveal="left">
                                <span className="eyebrow">Popular Articles</span>
                                <h2 className="h3 mb-4">Most-read guides</h2>
                                <div className="d-grid gap-3">
                                    <Link className="blog-item" to="/blog-details">
                                        <span className="popular-rank">01</span>
                                        <span className="blog-item-body">
                                            <span className="blog-cat">Home Search</span>
                                            <strong>
                                                How to compare properties and choose the one that
                                                fits your life
                                            </strong>
                                        </span>
                                    </Link>
                                    <Link className="blog-item" to="/blog-details">
                                        <span className="popular-rank">02</span>
                                        <span className="blog-item-body">
                                            <span className="blog-cat">Moving Tips</span>
                                            <strong>
                                                A simple checklist for moving into a new home
                                            </strong>
                                        </span>
                                    </Link>
                                    <Link className="blog-item" to="/blog-details">
                                        <span className="popular-rank">03</span>
                                        <span className="blog-item-body">
                                            <span className="blog-cat">Renting</span>
                                            <strong>
                                                Questions to ask before you sign a rental agreement
                                            </strong>
                                        </span>
                                    </Link>
                                </div>
                            </div>

                            <div className="col-lg-6" data-reveal="right">
                                <span className="eyebrow">Recent Articles</span>
                                <h2 className="h3 mb-4">Freshly published</h2>
                                <div className="blog-list">
                                    <Link className="blog-item" to="/blog-details">
                                        <img
                                            src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=65"
                                            alt=""
                                            width={400}
                                            height={400}
                                            loading="lazy"
                                        />
                                        <span className="blog-item-body">
                                            <span className="blog-cat">Property Guides</span>
                                            <strong>
                                                What to look for when viewing a property
                                            </strong>
                                            <span className="blog-meta">
                                                <span>28 Sep 2026</span>
                                                <span>4 min read</span>
                                            </span>
                                        </span>
                                    </Link>
                                    <Link className="blog-item" to="/blog-details">
                                        <img
                                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=65"
                                            alt=""
                                            width={400}
                                            height={400}
                                            loading="lazy"
                                        />
                                        <span className="blog-item-body">
                                            <span className="blog-cat">Real Estate Insights</span>
                                            <strong>
                                                Evaluating neighbourhood convenience before your next
                                                move
                                            </strong>
                                            <span className="blog-meta">
                                                <span>10 Sep 2026</span>
                                                <span>4 min read</span>
                                            </span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= 8. NEWSLETTER SUBSCRIPTION ================= */}
                <section className="section-pad pt-0">
                    <div className="container">
                        <div className="newsletter-box" data-reveal="">
                            <div className="row align-items-center g-4">
                                <div className="col-lg-6">
                                    <span className="eyebrow eyebrow--light">Newsletter</span>
                                    <h2>Get property guides straight to your inbox.</h2>
                                    <p>
                                        Occasional tips on home search, moving checklists, and
                                        SpeddyProp updates.
                                    </p>
                                </div>
                                <div className="col-lg-6">
                                    <form
                                        className="sp-form needs-validation"
                                        id="newsletterForm"
                                        noValidate
                                    >
                                        <div className="row g-2">
                                            <div className="col-sm-8">
                                                <label
                                                    htmlFor="newsletterEmail"
                                                    className="visually-hidden"
                                                >
                                                    Email address
                                                </label>
                                                <input
                                                    type="email"
                                                    className="form-control bg-white"
                                                    id="newsletterEmail"
                                                    required
                                                    placeholder="Enter your email address"
                                                />
                                                <div className="invalid-feedback text-warning">
                                                    Please enter a valid email address.
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <button
                                                    type="submit"
                                                    className="btn-brand btn-yellow w-100"
                                                >
                                                    Subscribe
                                                </button>
                                            </div>
                                        </div>
                                    </form>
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

export default Blog
