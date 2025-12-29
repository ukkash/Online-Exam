import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./StudentDashboard.css";

export default function StudentDashboard() {
    const navigate = useNavigate();
    const [exams, setExams] = useState([]);
    const [studentGrade, setStudentGrade] = useState(null);

    useEffect(() => {
        const role = (() => { try { return localStorage.getItem("role"); } catch (e) { return null; } })();
        if (role !== "student") navigate("/login");
    }, [navigate]);

    useEffect(() => {
        async function fetchStudentAndExams() {
            try {
               
                const userEmail = (() => { try { return localStorage.getItem("userEmail"); } catch (e) { return null; } })();
                
                if (userEmail) {
                
                    const usersRes = await api.get("/users");
                    const student = (usersRes.data || []).find(u => u.email === userEmail);
                    if (student && student.grade) {
                        setStudentGrade(student.grade);
                    }
                }

               
                const examsRes = await api.get('/exams');
                const allExams = examsRes.data || [];
                
               
                const filteredExams = studentGrade 
                    ? allExams.filter(exam => exam.grade === studentGrade)
                    : allExams;
                
                setExams(filteredExams);
            } catch (err) {
                console.error(err);
                setExams([]);
            }
        }
        fetchStudentAndExams();
    }, [studentGrade]);

    return (
        <Layout>
            <div className="container">
                <div className="dashboard-header">
                    <h2 className="page-title">Available Exams {studentGrade && `(Class ${studentGrade})`}</h2>
                </div>

                <div className="exams-grid">
                    {exams.length === 0 && <div className="card">No exams available.</div>}
                    {exams.map(exam => (
                        <div key={exam.id} className="card exam-card">
                            <h3>{exam.title}</h3>
                            <p>Questions: {exam.questions?.length || 0} • Duration: {exam.duration}m</p>
                            <button onClick={() => navigate(`/exam/${exam.id}`)}>Start Exam</button>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
