import Layout from "../components/Layout";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function TeacherDashboard() {
    const navigate = useNavigate();
    useEffect(() => {
        const role = (() => { try { return localStorage.getItem("role"); } catch (e) { return null; } })();
        if (role !== "teacher") navigate("/login");
    }, [navigate]);
   
    useEffect(() => {
        navigate('/create-exam');
    }, [navigate]);

    return null;
}
