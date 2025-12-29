import React, { useState, useRef } from "react";
import Layout from "../components/Layout";
import emailjs from "@emailjs/browser";
import "./ContactUs.css";


emailjs.init("1jHhPQL4glTc6acYT");

export default function ContactUs() {
    const form = useRef();
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
           
            const result = await emailjs.sendForm(
                "service_6l2tnex",
                "template_03vwapk",
                form.current,
                "1jHhPQL4glTc6acYT"
            );

            if (result.status === 200) {
                setSubmitted(true);
                form.current.reset();
                setTimeout(() => setSubmitted(false), 5000); // Hide success message after 5s
            }
        } catch (err) {
            console.error("Email send error:", err);
            setError("Failed to send message. Please try again later or contact support directly.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <section className="topics-section">
                <div className="container">
                    <h2 className="section-title">Contact Us</h2>
                    <p className="contact-intro">
                        Have a question or feedback? We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.
                    </p>

                    <div className="contact-wrapper">
                        {submitted && (
                            <div className="success-message">
                                ✓ Thank you! Your message has been sent successfully. We'll contact you soon.
                            </div>
                        )}

                        {error && (
                            <div className="error-message">
                                ✗ {error}
                            </div>
                        )}

                        <form ref={form} onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label className="form-label">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="form-input"
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="form-input"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    className="form-input"
                                    placeholder="What is this about?"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Message *
                                </label>
                                <textarea
                                    name="message"
                                    required
                                    rows="6"
                                    className="form-textarea"
                                    placeholder="Your message here..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="submit-btn"
                            >
                                {loading ? "Sending..." : "Send Message"}
                            </button>
                        </form>

                        <div className="contact-info-section">
                            <h3 className="contact-info-title">Other Ways to Reach Us</h3>
                            <p className="contact-info-item">
                                <strong>Email:</strong> support@e-exam.com
                            </p>
                            <p className="contact-info-item">
                                <strong>Phone:</strong> +91 8894387512
                            </p>
                            <p className="contact-info-item">
                                <strong>Address:</strong> 123 Education St, Learning City
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
