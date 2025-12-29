import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import "./Topics.css";

export default function Topics() {
    const topics = [
        { name: "Mathematics", url: "https://www.khanacademy.org/math" },
        { name: "Physics", url: "https://www.physicsclassroom.com/" },
        { name: "Chemistry", url: "https://www.chemistrystudent.com/" },
        { name: "Biology", url: "https://www.biologyonline.com/" },
        { name: "Computer Science", url: "https://www.codecademy.com/catalog/subject/computer-science" },
        { name: "Programming", url: "https://www.codecademy.com/" }
    ];

    const navigate = useNavigate();

    const handleExplore = (topic) => {
        const encoded = encodeURIComponent(topic);
        navigate(`/topics/${encoded}`);
    };

    return (
        <Layout>
            <section className="topics-section">
                <div className="container">
                    <h2 className="section-title">Topics</h2>
                    <div className="topics-grid">
                        {topics.map(topic => (
                            <div key={topic.name} className="topic-card">
                                <div>
                                    <h3 className="topic-title">{topic.name}</h3>
                                    <p className="topic-desc">A short introduction to {topic.name} topics and sample exams.</p>
                                </div>
                                <div className="topic-cta">
                                    <button 
                                        className="topic-button"
                                        onClick={() => handleExplore(topic.name)}
                                    >
                                        Explore
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
