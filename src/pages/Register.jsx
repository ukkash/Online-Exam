import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";
import "./Register.css";
import api from "../services/api";

export default function Register() {
    const [role, setRole] = useState("student");
    const [grade, setGrade] = useState("8");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        if (!trimmedEmail) {
            setError("Email is required.");
            return;
        }
        if (!trimmedPassword) {
            setError("Password is required.");
            return;
        }
        if (trimmedPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (trimmedPassword.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        if (trimmedEmail === trimmedPassword) {
            setError("Email and password must be different.");
            return;
        }

        try {
            
            const checkRes = await api.get("/users");
            const existingUsers = checkRes.data || [];
            
            if (existingUsers.some(u => u.email === trimmedEmail)) {
                setError("Email is already registered.");
                return;
            }
            
            if (existingUsers.some(u => u.password === trimmedPassword)) {
                setError("This password is already in use. Please choose a different password.");
                return;
            }

            
            const newUser = {
                id: Math.max(...existingUsers.map(u => u.id), 0) + 1,
                name: trimmedEmail.split("@")[0],
                email: trimmedEmail,
                password: trimmedPassword,
                role,
                grade: role === "student" ? parseInt(grade) : null
            };

            await api.post("/users", newUser);
            alert("Registration successful! You can now login.");
            navigate("/login");
        } catch (err) {
            console.error(err);
            setError("Registration failed. Please try again.");
        }
    }

    return (
        <Layout>
            <div className="container auth-container">
                <div className="card auth-card">
                    <h2 className="card-title">Register</h2>

                    <div className="toggle-row">
                        <button onClick={() => setRole("student")} className={`toggle-btn ${role === 'student' ? 'active' : ''}`}>Student</button>
                        <button onClick={() => setRole("teacher")} className={`toggle-btn ${role === 'teacher' ? 'active' : ''}`}>Teacher</button>
                    </div>

                    {role === "student" && (
                        <div className="grade-selector">
                            <label>Select Your Grade/Class:</label>
                            <select value={grade} onChange={e => setGrade(e.target.value)}>
                                <option value="8">Class 8</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                            </select>
                        </div>
                    )}

                    {error && <div className="error-box">{error}</div>}

                    <form onSubmit={handleSubmit} autoComplete="off">
                        <input name="email" autoComplete="off" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-full" />

                        <input name="password" autoComplete="new-password" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-full" />

                        <input name="confirmPassword" autoComplete="new-password" placeholder="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-full long" />

                        <button type="submit" className="primary-btn">Register as {role.charAt(0).toUpperCase() + role.slice(1)}</button>
                    </form>

                    <p className="auth-note">Already have an account? <Link to="/login" className="link-accent">Login here</Link></p>
                </div>
            </div>
        </Layout>
    );
}
