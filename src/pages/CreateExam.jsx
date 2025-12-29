import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/Layout";
import "./CreateExam.css";

export default function CreateExam() {
    const [title, setTitle] = useState("");
    const [grade, setGrade] = useState("8");
    const [qText, setQText] = useState("");
    const [qOptions, setQOptions] = useState("");
    const [qAnswer, setQAnswer] = useState("");
    const [questions, setQuestions] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const role = (() => { try { return localStorage.getItem("role"); } catch (e) { return null; } })();
        if (role !== "teacher") navigate("/login");
    }, [navigate]);

    function addQuestion() {
        if (!qText.trim()) return alert("Enter question text.");
        const options = qOptions.split(";").map(o => o.trim()).filter(Boolean);
        if (options.length < 2) return alert("Provide options separated by semicolons (at least 2).");
        if (!qAnswer.trim()) return alert("Provide correct answer that matches one of the options.");
        if (!options.includes(qAnswer.trim())) return alert("Correct answer must match one option.");

        setQuestions(prev => [...prev, { question: qText.trim(), options, answer: qAnswer.trim() }]);
        setQText("");
        setQOptions("");
        setQAnswer("");
    }

    async function saveExam() {
        if (!title.trim()) return alert("Please provide an exam title.");
        if (questions.length === 0) return alert("Add at least one question.");

        try {
            await api.post("/exams", { title, grade: parseInt(grade), duration: 30, questions });
            alert("Exam created successfully.");
            navigate("/teacher");
        } catch (err) {
            console.error(err);
            alert("Failed to create exam. Ensure the backend is running.");
        }
    }

    return (
        <Layout>
            <div className="container">
                <div className="card">
                    <h2 className="create-title">Create Exam</h2>
                    <div className="create-grid">
                        <input placeholder="Exam Title" value={title} onChange={e => setTitle(e.target.value)} />

                        <div className="grade-selector">
                            <label>Select Grade/Class:</label>
                            <select value={grade} onChange={e => setGrade(e.target.value)}>
                                <option value="8">Class 8</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                            </select>
                        </div>

                        <div className="question-box">
                            <h4>Add Question</h4>
                            <input placeholder="Question text" value={qText} onChange={e => setQText(e.target.value)} />
                            <input placeholder="Options (separate with semicolon ; )" value={qOptions} onChange={e => setQOptions(e.target.value)} />
                            <input placeholder="Correct answer (must match one option)" value={qAnswer} onChange={e => setQAnswer(e.target.value)} />
                            <div className="centered">
                                <button onClick={addQuestion}>Add Question</button>
                            </div>
                        </div>

                        <div>
                            <h4>Questions ({questions.length})</h4>
                            {questions.map((q, idx) => (
                                <div key={idx} className="question-item">
                                    <strong>{idx + 1}. {q.question}</strong>
                                    <div className="options">
                                        {q.options.map((opt, i) => <div key={i}>- {opt}</div>)}
                                    </div>
                                    <div className="answer">Answer: {q.answer}</div>
                                </div>
                            ))}
                        </div>
                        <div className="centered">
                            <button onClick={saveExam} className="save-btn">Save Exam</button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
