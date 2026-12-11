import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Contact = () => {
    const [contactInfo, setContactInfo] = useState({
        supportEmail: "",
        supportNumber: ""
    });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        number: "",
        subject: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        const fetchGeneralInfo = async () => {
            try {
                const response = await axios.get(
                    "https://mobappssolutiondevelopment.com/kleverProp/api/admin/settings/general",
                    { signal: controller.signal }
                );
                const data = response.data?.data;
                if (data) {
                    setContactInfo((prev) => ({
                        supportEmail: data.supportEmail || prev.supportEmail,
                        supportNumber: data.supportNumber || prev.supportNumber
                    }));
                }
            } catch (error) {
                if (!axios.isCancel(error)) {
                    console.error("Failed to fetch general settings:", error);
                }
            }
        };

        fetchGeneralInfo();
        return () => controller.abort();
    }, []);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            toast.error("Please fill in all required fields.");
            return;
        }

        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            const response = await axios.post(
                "https://mobappssolutiondevelopment.com/kleverProp/api/users/send-message",
                formData
            );

            form.classList.remove("was-validated");
            toast.success(response.data?.message || "Message sent successfully!");

            setFormData({
                name: "",
                email: "",
                number: "",
                subject: "",
                message: ""
            });
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message || error.message || "Something went wrong!"
            );
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <>
            {/* ================= 1. CREATIVE BREADCRUMB BANNER ================= */}
            <section
                className="page-hero"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=75')",
                }}
            >
                <div className="container">
                    <nav className="page-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/" data-i18n="nav.home">
                            Home
                        </Link>
                        <i className="fa-solid fa-chevron-right fa-2xs" aria-hidden="true" />
                        <span data-i18n="footer.contact_us">Contact Us</span>
                    </nav>
                    <span className="eyebrow" data-i18n="footer.get_in_touch">
                        Get in touch
                    </span>
                    <h1>
                        We’d love to <em>hear from you.</em>
                    </h1>
                    <p className="section-lead">
                        Reach out to our team for SpeddyProp app support, partnership
                        enquiries, or product feedback.
                    </p>
                </div>
            </section>

            {/* ================= 2. INTRO, 3. INFO CARDS & 4. CONTACT FORM ================= */}
            <section className="section-pad">
                <div className="container">
                    <div className="row g-5 align-items-start">
                        <div className="col-lg-5" data-reveal="left">
                            <span className="eyebrow">Direct Channels</span>
                            <h2 className="section-title">Connect with SpeddyProp.</h2>
                            <p className="section-lead mb-4">
                                Choose the channel that works best for you or send us a message
                                using the form.
                            </p>

                            <div className="d-grid gap-3">
                                <div className="contact-info-item">
                                    <i className="fa-solid fa-envelope" aria-hidden="true" />
                                    <div>
                                        <strong>Email Address</strong>
                                        <a href={`mailto:${contactInfo.supportEmail}`}>
                                            {contactInfo.supportEmail}
                                        </a>
                                    </div>
                                </div>
                                <div className="contact-info-item">
                                    <i className="fa-solid fa-phone" aria-hidden="true" />
                                    <div>
                                        <strong>Phone Number</strong>
                                        <a href={`tel:${contactInfo.supportNumber.replace(/\s+/g, '')}`}>
                                            {contactInfo.supportNumber}
                                        </a>
                                    </div>
                                </div>
                                <div className="contact-info-item">
                                    <i
                                        className="fa-solid fa-location-dot"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <strong>Office Address</strong>
                                        <span data-i18n="footer.location">
                                            Santo Domingo, República Dominicana
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7" data-reveal="right">
                            <div className="contact-panel">
                                <h2 className="h3 mb-4">Send Us a Message</h2>

                                <form
                                    className="sp-form needs-validation"
                                    id="contactForm"
                                    noValidate
                                    onSubmit={handleSubmit}
                                >
                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <label htmlFor="contactName" className="form-label">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="contactName"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Your full name"
                                            />
                                            <div className="invalid-feedback">
                                                Please enter your full name.
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="contactEmail" className="form-label">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="contactEmail"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="you@example.com"
                                            />
                                            <div className="invalid-feedback">
                                                Please enter a valid email address.
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="contactPhone" className="form-label">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="contactPhone"
                                                name="number"
                                                value={formData.number}
                                                onChange={handleChange}
                                                required
                                                placeholder="+1 (809) 000-0000"
                                            />
                                            <div className="invalid-feedback">
                                                Please enter your phone number.
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="contactSubject" className="form-label">
                                                Subject
                                            </label>
                                            <select
                                                className="form-select"
                                                id="contactSubject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="" disabled>
                                                    Choose a subject...
                                                </option>
                                                <option value="support">App Support</option>
                                                <option value="partnership">
                                                    Business / Partnership
                                                </option>
                                                <option value="feedback">Product Feedback</option>
                                                <option value="other">Other Enquiry</option>
                                            </select>
                                            <div className="invalid-feedback">
                                                Please select a subject.
                                            </div>
                                        </div>

                                        <div className="col-12">
                                            <label htmlFor="contactMessage" className="form-label">
                                                Message
                                            </label>
                                            <textarea
                                                className="form-control"
                                                id="contactMessage"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                rows={5}
                                                required
                                                placeholder="Tell us how we can help..."
                                            />
                                            <div className="invalid-feedback">
                                                Please enter your message.
                                            </div>
                                        </div>

                                        <div className="col-12 mt-4">
                                            <button
                                                type="submit"
                                                className="btn-brand btn-navy"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? "Sending..." : "Send Message"}{" "}
                                                <i
                                                    className="fa-solid fa-paper-plane"
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </div>

                                    </div>
                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 5. WHY CONTACT SPEDDYPROP? ================= */}
            <section className="section-pad surface-soft">
                <div className="container">
                    <div className="text-center mx-auto mb-5 head-narrow" data-reveal="">
                        <span className="eyebrow">How We Can Help</span>
                        <h2 className="section-title">Why contact SpeddyProp?</h2>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4" data-reveal="">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-headset" aria-hidden="true" />
                                </div>
                                <h3>App Support</h3>
                                <p>
                                    Questions about searching, saving favourites, or navigating
                                    the SpeddyProp mobile app.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-4" data-reveal="">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i className="fa-solid fa-handshake" aria-hidden="true" />
                                </div>
                                <h3>Partnerships</h3>
                                <p>
                                    Connect with our team regarding real estate collaborations
                                    and regional opportunities.
                                </p>
                            </article>
                        </div>
                        <div className="col-md-4" data-reveal="">
                            <article className="sp-card">
                                <div className="sp-card-icon">
                                    <i
                                        className="fa-solid fa-comment-dots"
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3>Product Feedback</h3>
                                <p>
                                    Share ideas that help us make your property search even
                                    clearer and faster.
                                </p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 6. FREQUENTLY ASKED QUESTIONS & 7. GOOGLE MAP ================= */}
            <section className="section-pad">
                <div className="container">
                    <div className="row g-5 align-items-start">
                        <div className="col-lg-6" data-reveal="left">
                            <span className="eyebrow">Quick Answers</span>
                            <h2 className="section-title">Frequently Asked Questions</h2>
                            <div className="accordion sp-accordion mt-4" id="contactFaq">
                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#cFaq1"
                                            aria-expanded="true"
                                            aria-controls="cFaq1"
                                        >
                                            How can I reach SpeddyProp support quickly?
                                        </button>
                                    </h3>
                                    <div
                                        id="cFaq1"
                                        className="accordion-collapse collapse show"
                                        data-bs-parent="#contactFaq"
                                    >
                                        <div className="accordion-body">
                                            You can submit the enquiry form above or email us
                                            directly at{' '}
                                            <a href="mailto:klever_correa@innovatechglobal.com">
                                                klever_correa@innovatechglobal.com
                                            </a>
                                            .
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#cFaq2"
                                            aria-expanded="false"
                                            aria-controls="cFaq2"
                                        >
                                            Where is SpeddyProp located?
                                        </button>
                                    </h3>
                                    <div
                                        id="cFaq2"
                                        className="accordion-collapse collapse"
                                        data-bs-parent="#contactFaq"
                                    >
                                        <div className="accordion-body">
                                            Our office is based in Santo Domingo, República
                                            Dominicana.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#cFaq3"
                                            aria-expanded="false"
                                            aria-controls="cFaq3"
                                        >
                                            Where can I find app usage guides?
                                        </button>
                                    </h3>
                                    <div
                                        id="cFaq3"
                                        className="accordion-collapse collapse"
                                        data-bs-parent="#contactFaq"
                                    >
                                        <div className="accordion-body">
                                            Visit our <Link to="/help">Help Centre</Link> or{' '}
                                            <Link to="/how-it-works">How It Works</Link> page
                                            for step-by-step details.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6" data-reveal="right">
                            <span className="eyebrow">Location</span>
                            <h2 className="section-title">Find us in Santo Domingo</h2>
                            <p className="section-lead mb-4">
                                Santo Domingo, República Dominicana
                            </p>
                            <div className="map-frame">
                                <iframe
                                    title="SpeddyProp Location — Santo Domingo, República Dominicana"
                                    src="https://www.google.com/maps?q=Santo+Domingo,+Dominican+Republic&output=embed"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 8. DOWNLOAD APP CTA ================= */}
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

export default Contact
