import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div>
                        <div className="brand-row">
                            <div className="logo-badge">EE</div>
                            <h3 className="brand-title">E-Exam</h3>
                        </div>
                        <p className="footer-desc">Modern online exam platform with role-based access, secure assessments, and real-time scoring.</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="link-list">
                            <li><Link to="/" className="footer-link">Home</Link></li>
                            <li><Link to="/login" className="footer-link">Login</Link></li>
                            <li><Link to="/register" className="footer-link">Register</Link></li>
                        </ul>
                    </div>

                    {/* For Users */}
                    <div>
                        <h4 className="footer-heading">For Users</h4>
                        <ul className="link-list">
                            <li><a href="#" className="footer-link">For Students</a></li>
                            <li><a href="#" className="footer-link">For Teachers</a></li>
                            <li><a href="#" className="footer-link">FAQ</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="footer-heading">Contact</h4>
                        <ul className="link-list">
                            <li><a href="mailto:support@e-exam.example" className="footer-link">support@e-exam.com</a></li>
                            <li className="contact-item">📞 +91 8894387512</li>
                            <li className="contact-item">📍 123 Education St, county</li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="footer-divider">
                    <p className="footer-meta">© {currentYear} E-Exam. All rights reserved.</p>
                    <div className="footer-meta-links">
                        <a href="#" className="footer-meta-link">Privacy Policy</a>
                        <a href="#" className="footer-meta-link">Terms of Service</a>
                        <a href="#" className="footer-meta-link">Contact Us</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
