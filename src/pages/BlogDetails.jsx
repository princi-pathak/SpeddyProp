import React from 'react'
import { Link } from 'react-router-dom'

const BlogDetails = () => {
    return (
        <>
                {/* ================= CREATIVE BREADCRUMB BANNER ================= */}
                <section
                    className="page-hero"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1600&q=75')",
                    }}
                >
                    <div className="container">
                        <nav className="page-breadcrumb" aria-label="Breadcrumb">
                            <Link to="/" data-i18n="nav.home">
                                Home
                            </Link>
                            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
                            <Link to="/blog" data-i18n="nav.blog">
                                Blog
                            </Link>
                            <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
                            <span>Article</span>
                        </nav>
                        <span className="blog-tag mb-3 d-inline-block" data-i18n="blog.feat_tag">
                            Home Search
                        </span>
                        <h1 data-i18n="blog.feat_title">
                            How to compare properties and choose the one that fits your life
                        </h1>
                        <div className="blog-meta mt-3 text-white-50">
                            <span>
                                <i className="fa-regular fa-user" aria-hidden="true" /> SpeddyProp
                                Editorial
                            </span>
                            <span>
                                <i className="fa-regular fa-calendar" aria-hidden="true" />{' '}
                                <span data-i18n="blog.feat_date">12 Oct 2026</span>
                            </span>
                            <span>
                                <i className="fa-regular fa-clock" aria-hidden="true" />{' '}
                                <span data-i18n="blog.feat_time">6 min read</span>
                            </span>
                        </div>
                    </div>
                </section>

                {/* ================= ARTICLE BODY ================= */}
                <section className="section-pad">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-8">
                                <img
                                    className="article-hero-img"
                                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=70"
                                    alt="Modern house keys and property"
                                    width={1200}
                                    height={675}
                                />

                                <div className="article-prose">
                                    <p>
                                        Choosing between two or three promising homes is often harder
                                        than starting the search itself. When every listing looks
                                        appealing in photos, having a structured way to compare them
                                        side by side makes the decision far clearer.
                                    </p>

                                    <h2>1. Separate non-negotiables from nice-to-haves</h2>
                                    <p>
                                        Before booking viewings, list three essentials you cannot
                                        compromise on—such as commute time, bedroom count, or
                                        natural light. Keep secondary preferences like balcony size
                                        or finishes in a separate column so you do not lose sight of
                                        daily practicality.
                                    </p>

                                    <div className="article-callout">
                                        <strong>Quick Tip</strong>
                                        Save your top three properties in SpeddyProp and review
                                        their core details side by side right before each visit.
                                    </div>

                                    <h2>2. Evaluate the neighbourhood at different hours</h2>
                                    <p>
                                        A street that feels quiet on a Sunday afternoon can look
                                        very different during weekday rush hour. Pay attention to
                                        nearby transit access, grocery options, parking
                                        availability, and ambient noise.
                                    </p>

                                    <h2>3. Compare total monthly costs, not just headline price</h2>
                                    <p>
                                        Look beyond the base rent or purchase price. Factor in
                                        utilities, maintenance fees, and commuting expenses so your
                                        comparison reflects the true cost of living in each space.
                                    </p>
                                </div>

                                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-5 pt-4 border-top">
                                    <div className="share-strip">
                                        <span className="fw-bold small text-muted">Share:</span>
                                        <button
                                            type="button"
                                            className="share-btn"
                                            id="copyArticleLink"
                                        >
                                            <i className="fa-solid fa-link" aria-hidden="true" />{' '}
                                            Copy Link
                                        </button>
                                        <a
                                            className="share-btn"
                                            href="mailto:?subject=SpeddyProp%20Property%20Guide"
                                        >
                                            <i
                                                className="fa-solid fa-envelope"
                                                aria-hidden="true"
                                            />{' '}
                                            Email
                                        </a>
                                    </div>
                                    <Link className="btn-brand btn-navy" to="/blog">
                                        <i className="fa-solid fa-arrow-left" aria-hidden="true" />{' '}
                                        All Articles
                                    </Link>
                                </div>
                            </div>

                            <aside className="col-lg-4">
                                <div className="sp-card mb-4">
                                    <span className="eyebrow">Related Articles</span>
                                    <div className="blog-list mt-2">
                                        <Link className="blog-item" to="/blog-details">
                                            <img
                                                src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=400&q=65"
                                                alt=""
                                                width={400}
                                                height={400}
                                                loading="lazy"
                                            />
                                            <span className="blog-item-body">
                                                <span
                                                    className="blog-cat"
                                                    data-i18n="blog.item1_tag"
                                                >
                                                    Moving Tips
                                                </span>
                                                <strong data-i18n="blog.item1_title">
                                                    A simple checklist for moving into a new home
                                                </strong>
                                                <span className="blog-meta">
                                                    <span data-i18n="blog.item1_date">
                                                        04 Oct 2026
                                                    </span>
                                                    <span data-i18n="blog.item1_time">
                                                        5 min read
                                                    </span>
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
                                                <span
                                                    className="blog-cat"
                                                    data-i18n="blog.item2_tag"
                                                >
                                                    Guides
                                                </span>
                                                <strong data-i18n="blog.item2_title">
                                                    What to look for when viewing a property
                                                </strong>
                                                <span className="blog-meta">
                                                    <span data-i18n="blog.item2_date">
                                                        28 Sep 2026
                                                    </span>
                                                    <span data-i18n="blog.item2_time">
                                                        4 min read
                                                    </span>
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
                                                <span
                                                    className="blog-cat"
                                                    data-i18n="blog.item3_tag"
                                                >
                                                    Renting
                                                </span>
                                                <strong data-i18n="blog.item3_title">
                                                    Questions to ask before you sign a rental
                                                    agreement
                                                </strong>
                                                <span className="blog-meta">
                                                    <span data-i18n="blog.item3_date">
                                                        19 Sep 2026
                                                    </span>
                                                    <span data-i18n="blog.item3_time">
                                                        5 min read
                                                    </span>
                                                </span>
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>

                {/* ================= DOWNLOAD APP CTA ================= */}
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

export default BlogDetails
