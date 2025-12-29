import React from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";
import "./TopicDetail.css";

export default function TopicDetail() {
    const { topic } = useParams();
    const decoded = decodeURIComponent(topic || "");
    const grades = [8, 9, 10];

    const makeSearchUrl = (t, g) => {
        const q = `${t} class ${g} resources`;
        return `https://www.google.com/search?q=${encodeURIComponent(q)}`;
    };

    return (
        <Layout>
            <section className="topics-section">
                <div className="container">
                    <h2 className="section-title">{decoded} — Choose Grade</h2>

                    <div className="topics-grid">
                        {grades.map((g) => (
                            <div key={g} className="topic-card">
                                <div>
                                    <h3 className="topic-title">Class {g}</h3>
                                    <p className="topic-desc">Curated resources and sample exams for {decoded} — Class {g}.</p>
                                </div>
                                <div className="topic-cta">
                                    <a className="topic-button" href={makeSearchUrl(decoded, g)} target="_blank" rel="noopener noreferrer">Open Resources</a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="topic-detail-footer">
                        <Link to="/topics" className="link-accent">Back to Topics</Link>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
