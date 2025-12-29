import Layout from "../components/Layout";
import "./QuestionBank.css";

export default function QuestionBank() {
    const questionBanks = [
        {
            category: "Physics",
            description: "Questions on Mechanics, Optics, Thermodynamics, and Electromagnetism",
            difficulty: "Beginner to Advanced",
            questions: 150
        },
        {
            category: "Chemistry",
            description: "Questions on Organic, Inorganic, and Physical Chemistry",
            difficulty: "Beginner to Advanced",
            questions: 120
        },
        {
            category: "Biology",
            description: "Questions on Cell Biology, Genetics, Ecology, and Human Physiology",
            difficulty: "Beginner to Advanced",
            questions: 140
        },
        {
            category: "Mathematics",
            description: "Questions on Algebra, Geometry, Calculus, and Statistics",
            difficulty: "Beginner to Advanced",
            questions: 180
        },
        {
            category: "Computer Science",
            description: "Questions on Programming, Data Structures, and Algorithms",
            difficulty: "Beginner to Advanced",
            questions: 160
        }
        
    ];

    return (
        <Layout>
            <section className="topics-section">
                <div className="container">
                    <h2 className="section-title">Question Bank</h2>
                    <p className="question-bank-intro">
                        Practice questions organized by subject. Choose a category to start practicing.
                    </p>
                    <div className="topics-grid">
                        {questionBanks.map((bank) => (
                            <div key={bank.category} className="topic-card">
                                <div>
                                    <h3 className="topic-title">{bank.category}</h3>
                                    <p className="topic-desc">{bank.description}</p>
                                    <div className="question-bank-info">
                                        <p className="info-item">
                                            <strong>Difficulty:</strong> {bank.difficulty}
                                        </p>
                                        <p className="info-item">
                                            <strong>Questions:</strong> {bank.questions}
                                        </p>
                                    </div>
                                </div>
                                <div className="topic-cta">
                                    <button className="topic-button">
                                        Practice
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
