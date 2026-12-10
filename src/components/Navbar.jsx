import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            {/* ================= HEADER ================= */}
            <header className="site-header" id="siteHeader">
                <nav className="navbar navbar-expand-lg" aria-label="Main navigation">
                    <div className="container">
                        <Link className="brand" to="/" aria-label="SpeddyProp home">
                            <img
                                className="brand-logo"
                                src="/assets/img/logo.png"
                                alt="SpeddyProp"
                                width={150}
                                height={64}
                            />
                        </Link>
                        {/* Header right side: Language toggle and Mobile menu toggler */}
                        <div className="header-right order-lg-3 ms-auto ms-lg-3 d-flex align-items-center">
                            <div
                                className="lang-switch"
                                id="langSwitch"
                                role="group"
                                aria-label="Language selector"
                            >
                                <button
                                    type="button"
                                    className="lang-btn active"
                                    data-lang="en"
                                    aria-pressed="true"
                                    aria-label="English"
                                >
                                    EN
                                </button>
                                <button
                                    type="button"
                                    className="lang-btn"
                                    data-lang="es"
                                    aria-pressed="false"
                                    aria-label="Español"
                                >
                                    ES
                                </button>
                            </div>
                            <button
                                className="navbar-toggler ms-2 ms-sm-3"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#mainMenu"
                                aria-controls="mainMenu"
                                aria-expanded="false"
                                aria-label="Open navigation menu"
                            >
                                <i className="fa-solid fa-bars" aria-hidden="true" />
                            </button>
                        </div>
                        <div
                            className="collapse navbar-collapse order-lg-2 justify-content-end"
                            id="mainMenu"
                        >
                            <button
                                className="menu-close"
                                type="button"
                                id="menuClose"
                                aria-label="Close navigation menu"
                            >
                                <i className="fa-solid fa-xmark" aria-hidden="true" />
                            </button>
                            <ul className="navbar-nav align-items-lg-center">
                                <li className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                        to="/"
                                        end
                                        data-i18n="nav.home"
                                    >
                                        Home
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                        to="/about"
                                        data-i18n="nav.about"
                                    >
                                        About
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                        to="/features"
                                        data-i18n="nav.features"
                                    >
                                        Features
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                        to="/how-it-works"
                                        data-i18n="nav.how"
                                    >
                                        How It Works
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                        to="/blog"
                                        data-i18n="nav.blog"
                                    >
                                        Blog
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                        to="/contact"
                                        data-i18n="nav.contact"
                                    >
                                        Contact
                                    </NavLink>
                                </li>
                                <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                                    <a
                                        className="btn-brand btn-yellow"
                                        href="#download"
                                        data-i18n="nav.download"
                                    >
                                        Download
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Navbar
