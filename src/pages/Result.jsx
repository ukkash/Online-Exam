import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import api from "../services/api";
import "./Result.css";

export default function Result() {
    const [stats, setStats] = useState({ total: 0, passed: 0, failed: 0 });
    const [exams, setExams] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const resResults = await api.get('/results');
                const results = resResults.data || [];
                
                const resExams = await api.get('/exams');
                const examsData = resExams.data || [];
                setExams(examsData);

                
                const total = results.length;
                const passed = results.filter(r => r.score >= Math.ceil((r.total || 1) / 2)).length;
                const failed = total - passed;

                setStats({ total, passed, failed });
            } catch (err) {
                console.error(err);
                setStats({ total: 0, passed: 0, failed: 0 });
            }
        }
        load();
    }, []);

    const passRate = stats.total > 0 ? ((stats.passed / stats.total) * 100).toFixed(1) : 0;
    const maxValue = Math.max(stats.total, stats.passed, stats.failed, 10);

    return (
        <Layout>
            <div className="container">
                <h2 className="page-title">Exam Statistics</h2>

               
                <div className="result-grid">
                    <div className="card summary-card card--info">
                        <h3 className="summary-number num-info">{stats.total}</h3>
                        <p className="summary-label">Total Students Attended</p>
                    </div>

                    <div className="card summary-card card--success">
                        <h3 className="summary-number num-success">{stats.passed}</h3>
                        <p className="summary-label">Students Passed</p>
                    </div>

                    <div className="card summary-card card--danger">
                        <h3 className="summary-number num-danger">{stats.failed}</h3>
                        <p className="summary-label">Students Failed</p>
                    </div>

                    <div className="card summary-card card--warn">
                        <h3 className="summary-number num-warn">{passRate}%</h3>
                        <p className="summary-label">Pass Rate</p>
                    </div>
                </div>

                
                <div className="card bar-card">
                    <h3 className="section-sub">Student Attendance & Pass Rate</h3>
                    <div className="bar-chart">
                       
                        <div className="bar-column">
                            <div className="bar bar--info" style={{ ['--bar-h']: `${(stats.total / maxValue) * 250}px` }}>{stats.total}</div>
                            <p className="bar-label label-info">Total Attended</p>
                        </div>

                       
                        <div className="bar-column">
                            <div className="bar bar--success" style={{ ['--bar-h']: `${(stats.passed / maxValue) * 250}px` }}>{stats.passed}</div>
                            <p className="bar-label label-success">Passed</p>
                        </div>

                     
                        <div className="bar-column">
                            <div className="bar bar--danger" style={{ ['--bar-h']: `${(stats.failed / maxValue) * 250}px` }}>{stats.failed}</div>
                            <p className="bar-label label-danger">Failed</p>
                        </div>
                    </div>

                   
                    <div className="xaxis">Based on {stats.total} exam submissions</div>
                </div>

               
                {exams.length > 0 && (
                    <div className="card exams-overview">
                        <h3 className="section-sub-small">Exams Overview</h3>
                            <div className="exams-grid">
                            {exams.map(exam => {
                                const examResults = stats.total > 0 ? Math.round((stats.passed / stats.total) * 100) : 0;
                                return (
                                    <div key={exam.id} className="exam-item">
                                        <div>
                                            <h4>{exam.title}</h4>
                                            <p>{exam.questions?.length || 0} questions • {exam.duration} min</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}

