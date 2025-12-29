
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [role, setRole] = useState(() => {
        try { return localStorage.getItem("role"); } catch (e) { return null; }
    });
    const navigate = useNavigate();

    useEffect(() => {
        function onStorage() {
            try { setRole(localStorage.getItem("role")); } catch (e) {}
        }
        function onRoleChange() { onStorage(); }
        window.addEventListener("storage", onStorage);
        window.addEventListener("rolechange", onRoleChange);
        return () => {
            window.removeEventListener("storage", onStorage);
            window.removeEventListener("rolechange", onRoleChange);
        };
    }, []);

    let links = [];
    if (!role) {
        
        links = [{ to: "/", label: "Home" }, { to: "/topics", label: "Topics" }, { to: "/faculties", label: "Faculties" }, { to: "/faq", label: "FAQ" }, { to: "/contact-us", label: "Contact Us" }];
    } else if (role === "student") {
       
        links = [{ to: "/student", label: "Dashboard" }, { to: "/question-bank", label: "Question Bank" }];
    } else if (role === "teacher") {
        
        links = [{ to: "/create-exam", label: "Create Exam" }, { to: "/result", label: "Results" }];
    }

    function handleLogout() {
        try { localStorage.removeItem("role"); } catch (e) {}
        setRole(null);
        navigate("/");
    }

    return (
        <nav className="navbar">
            <Link to="/" className="brand" onClick={() => setOpen(false)}>
                <div className="logo">EE</div>
                <div className="title">E-Exam</div>
            </Link>

            <div className={`nav-links ${open ? "open" : ""}`}>
                {links.map((l) => (
                    <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
                ))}

                <div className="cta">
                    {!role ? (
                        <>
                            <Link to="/login"><button onClick={() => setOpen(false)}>Login</button></Link>
                        </>
                    ) : (
                        <button onClick={() => { setOpen(false); handleLogout(); }}>Logout</button>
                    )}
                </div>
            </div>

            <button className="hamburger" aria-label="Toggle navigation" onClick={() => setOpen((v) => !v)}>
                {open ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 18L18 6M6 6l12 12" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18M3 12h18M3 18h18" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                )}
            </button>
        </nav>
    );
}
