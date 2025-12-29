import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";
import "./Login.css";
import api from "../services/api";

export default function Login() {
    const [role, setRole] = useState("student");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Email and password are required.");
            return;
        }

        try {
            
            const res = await api.get("/users");
            const users = res.data || [];
            const user = users.find(u => u.email === email.trim() && u.password === password);

            if (!user) {
                setError("Invalid email or password.");
                return;
            }

            if (user.role !== role) {
                setError(`This account is registered as a ${user.role}, not a ${role}.`);
                return;
            }

           
            try { localStorage.setItem("role", role); } catch (err) { }
            try { localStorage.setItem("userEmail", user.email); } catch (err) { }
            setEmail("");
            setPassword("");
            try { window.dispatchEvent(new Event('rolechange')); } catch (e) { }

            if (role === "teacher") navigate("/teacher");
            else navigate("/student");
        } catch (err) {
            console.error(err);
            setError("Login failed. Please try again.");
        }
    }

    
    useEffect(() => {
        setEmail("");
        setPassword("");
    }, []);

    return (
        <Layout>
            <div className="container auth-container">
                <div className="card auth-card">
                    <h2 className="card-title">Login</h2>

                    <div className="toggle-row">
                        <button onClick={() => setRole("student")} className={`toggle-btn ${role === 'student' ? 'active' : ''}`}>Student</button>
                        <button onClick={() => setRole("teacher")} className={`toggle-btn ${role === 'teacher' ? 'active' : ''}`}>Teacher</button>
                    </div>

                    {error && <div className="error-box">{error}</div>}

                    <form onSubmit={handleSubmit} autoComplete="off">
                        <input name="email" autoComplete="off" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-full" />

                        <input name="password" autoComplete="new-password" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-full long" />

                        <button type="submit" className="primary-btn">Continue as {role.charAt(0).toUpperCase() + role.slice(1)}</button>
                    </form>

                    <p className="auth-note">Don't have an account? <Link to="/register" className="link-accent">Register here</Link></p>
                </div>
            </div>
        </Layout>
    );
}
