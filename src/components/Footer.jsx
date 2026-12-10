import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            {/* ================= FOOTER ================= */}
            <footer className="site-footer">
                <div className="container">
                    <div className="row g-0 footer-split">
                        {/* white vertical panel */}
                        <div className="col-lg-4 footer-white">
                            <Link
                                className="brand footer-logo"
                                to="/"
                                aria-label="SpeddyProp home"
                            >
                                <img
                                    className="brand-logo"
                                    src="/assets/img/logo.png"
                                    alt="SpeddyProp"
                                    width={150}
                                    height={64}
                                    loading="lazy"
                                />
                            </Link>
                            <p className="footer-text" data-i18n="footer.desc">
                                SpeddyProp is a real estate mobile app that helps you find, match
                                and move into your next property.
                            </p>
                            <div className="footer-social" aria-label="Social media">
                                <a href="#" aria-label="Facebook">
                                    <i className="fa-brands fa-facebook-f" aria-hidden="true" />
                                </a>
                                <a href="#" aria-label="Instagram">
                                    <i className="fa-brands fa-instagram" aria-hidden="true" />
                                </a>
                                <a href="#" aria-label="X">
                                    <i className="fa-brands fa-x-twitter" aria-hidden="true" />
                                </a>
                                <a href="#" aria-label="LinkedIn">
                                    <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
                                </a>
                            </div>
                            <div className="footer-stores">
                                <a
                                    className="store-btn store-btn--yellow store-btn--sm"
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
                                    className="store-btn store-btn--navy store-btn--sm"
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
                        {/* light side */}
                        <div className="col-lg-8 footer-rest">
                            <div className="row g-4 footer-main">
                                <div className="col-6 col-md-3">
                                    <h4 data-i18n="footer.explore">Explore</h4>
                                    <ul>
                                        <li>
                                            <Link to="/about" data-i18n="nav.about">
                                                About
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/features" data-i18n="nav.features">
                                                Features
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/how-it-works" data-i18n="nav.how">
                                                How It Works
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/blog" data-i18n="nav.blog">
                                                Blog
                                            </Link>
                                        </li>
                                        <li>
                                            <a href="#download" data-i18n="nav.download">
                                                Download
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-6 col-md-3">
                                    <h4 data-i18n="footer.support">Support</h4>
                                    <ul>
                                        <li>
                                            <Link to="/help" data-i18n="footer.help">
                                                Help Centre
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/contact" data-i18n="footer.contact_us">
                                                Contact Us
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/privacy" data-i18n="footer.privacy">
                                                Privacy Policy
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/terms" data-i18n="footer.terms">
                                                Terms of Service
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-md-6">
                                    <h4 data-i18n="footer.get_in_touch">Get in touch</h4>
                                    <ul className="footer-contact">
                                        <li>
                                            <i className="fa-solid fa-envelope" aria-hidden="true" />
                                            <a
                                                className="noWrap"
                                                href="mailto:klever_correa@innovatechglobal.com"
                                            >
                                                klever_correa@innovatechglobal.com
                                            </a>
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-phone" aria-hidden="true" />
                                            <a href="tel:+18094534376">+1 (809) 453-4376</a>
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-location-dot" aria-hidden="true" />
                                            <span data-i18n="footer.location">
                                                Santo Domingo, República Dominicana
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="footer-bottom">
                                <p className="footer-copy">
                                    © <span id="year">2026</span> SpeddyProp.{" "}
                                    <span data-i18n="footer.rights">All rights reserved.</span>
                                </p>
                                <p className="footer-tag" data-i18n-html="hero.tagline">
                                    FIND <b>|</b> MATCH <b>|</b> MOVE
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
