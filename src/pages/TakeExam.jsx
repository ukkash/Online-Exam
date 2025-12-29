import Layout from "../components/Layout";
import "./TakeExam.css";
import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function TakeExam() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [exam, setExam] = useState(null);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(null);
    const timerRef = useRef(null);
    const submittedRef = useRef(false);

    useEffect(() => {
        const role = (() => { try { return localStorage.getItem("role"); } catch (e) { return null; } })();
        if (role !== "student") navigate("/login");
    }, [navigate]);

    useEffect(() => {
        async function load() {
            try {
                const res = await api.get(`/exams/${id}`);
                const data = res.data;
                setExam(data);
                setTimeLeft((data.duration || 1) * 60);
            } catch (err) {
                console.error(err);
                alert("Failed to load exam.");
                navigate('/student');
            }
        }
        if (id) load();
    }, [id, navigate]);

    useEffect(() => {
        if (timeLeft == null) return;
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) {
                    clearInterval(timerRef.current);
                    if (!submittedRef.current) handleAutoSubmit();
                    return 0;
                }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [timeLeft]);

    function chooseAnswer(qId, value) {
        setAnswers(prev => ({ ...prev, [qId]: value }));
    }

    async function doSubmit() {
        if (!exam) return;
        submittedRef.current = true;
        const student = (() => { try { return localStorage.getItem('userEmail') || 'student'; } catch (e) { return 'student'; } })();
        const answerList = (exam.questions || []).map((q, idx) => ({ questionId: q.id ?? idx, answer: answers[q.id] || "" }));

        let score = 0;
        (exam.questions || []).forEach((q, idx) => {
            if ((answers[q.id] || "").toString().trim() === (q.answer || "").toString().trim()) score += 1;
        });

        try {
            await api.post('/results', { examId: exam.id, student, answers: answerList, score, total: exam.questions?.length || 0, submittedAt: new Date().toISOString() });
            alert(`Submitted. Score: ${score}/${exam.questions?.length || 0}`);
            navigate('/student');
        } catch (err) {
            console.error(err);
            alert('Failed to submit answers.');
        }
    }

    function handleAutoSubmit() {
        if (submittedRef.current) return;
        submittedRef.current = true;
        alert('Time is up — submitting your answers automatically.');
        doSubmit();
    }

    if (!exam) return null;

    const minutes = Math.floor((timeLeft || 0) / 60).toString().padStart(2, '0');
    const seconds = ((timeLeft || 0) % 60).toString().padStart(2, '0');

    return (
        <Layout>
            <div className="container">
                <div className="card">
                    <div className="exam-header">
                            <h2>{exam.title}</h2>
                            <div className="time-left">Time Left: {minutes}:{seconds}</div>
                        </div>

                    {(exam.questions || []).map((q, idx) => (
                        <div key={q.id || idx} className="question-wrapper">
                            <p><strong>{idx + 1}. {q.question}</strong></p>
                            <div className="question-block">
                            {q.options?.map((opt, i) => (
                                <label key={i} className="option-label">
                                    <input type="radio" name={`q-${q.id || idx}`} value={opt} checked={answers[q.id] === opt} onChange={() => chooseAnswer(q.id, opt)} /> {opt}
                                </label>
                            ))}
                            </div>
                        </div>
                    ))}

                    <button className="submit-btn" onClick={doSubmit} disabled={submittedRef.current}>Submit</button>
                </div>
            </div>
        </Layout>
    );
}
