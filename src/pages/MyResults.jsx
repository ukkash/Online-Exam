
// MyResults: shows the current student's past exam submissions.
// It matches `userEmail` from localStorage and displays score and answers.
import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";
import { getUserEmail } from "../utils/auth";

export default function MyResults() {
    const [results, setResults] = useState([]);
    const [exams, setExams] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const userEmail = getUserEmail();
                if (!userEmail) return setResults([]);

                const [resResults, resExams] = await Promise.all([api.get('/results'), api.get('/exams')]);
                const allResults = resResults.data || [];
                const examsData = resExams.data || [];
                setExams(examsData);

                const localName = userEmail.split('@')[0];
                const my = allResults.filter(r => r.student === userEmail || r.student === localName || r.student?.toString() === localName || r.student === 'student');
                setResults(my);
            } catch (err) {
                console.error(err);
                setResults([]);
            }
        }
        load();
    }, []);

    return (
        <Layout>
            <div className="container">
                <h2 className="page-title">My Results</h2>

                {results.length === 0 && <div className="card">No results found.</div>}

                <div className="results-grid">
                    {results.map(r => {
                        const exam = exams.find(e => e.id === r.examId) || { title: 'Unknown Exam' };
                        return (
                            <div key={r.id} className="card result-card">
                                <h3>{exam.title}</h3>
                                <p>Score: {r.score}/{r.total}</p>
                                <p>Submitted: {new Date(r.submittedAt).toLocaleString()}</p>
                                <details>
                                    <summary>Answers</summary>
                                    <ul>
                                        {(r.answers || []).map((a, i) => (
                                            <li key={i}>Q {a.questionId}: {a.answer || '<no answer>'}</li>
                                        ))}
                                    </ul>
                                </details>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Layout>
    );
}
