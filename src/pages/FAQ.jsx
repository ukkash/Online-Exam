import Layout from "../components/Layout";
import "./FAQ.css";

export default function FAQ() {
    const faqs = [
        {
            question: "What is E-Exam?",
            answer: "E-Exam is an online examination platform designed for students and educators. It allows teachers to create exams and students to take them with automatic scoring and result tracking."
        },
        {
            question: "How do I register on E-Exam?",
            answer: "Click on the 'Login' button in the navbar, then select 'Register here' at the bottom of the login page. Choose your role (Student or Teacher), enter your email, password, and for students, select your grade. Submit to create your account."
        },
        {
            question: "What's the difference between Student and Teacher roles?",
            answer: "Students can view available exams, take timed exams, and track their results. Teachers can create new exams with questions, set correct answers, and view overall exam statistics and pass rates."
        },
        {
            question: "How do I take an exam?",
            answer: "After logging in as a student, go to the 'Exam' section. Select an exam to start. You'll see a timer, questions with multiple-choice options, and a Submit button. Your score is calculated automatically after submission."
        },
        {
            question: "Can I see my past exam results?",
            answer: "Yes! Your exam results are saved automatically. You can view your score, number of questions attempted, and your answers from each submission."
        },
        {
            question: "How long do I have to complete an exam?",
            answer: "Each exam has a specific duration set by the teacher. The timer counts down during the exam. If time runs out, your answers are submitted automatically."
        },
        {
            question: "How are exam scores calculated?",
            answer: "Scores are calculated based on the number of correct answers divided by the total number of questions. Your answer must match the teacher's specified correct answer exactly."
        },
        {
            question: "What subjects can I study on E-Exam?",
            answer: "E-Exam covers multiple subjects including Science (Physics, Chemistry, Biology), Mathematics, Engineering, Commerce, Humanities, Medical, and Information Technology. Browse our Faculties section to explore available courses."
        },
        {
            question: "Can I retake an exam?",
            answer: "Yes, you can take the same exam multiple times. Each attempt is recorded separately with its own score and timestamp. This helps you track your progress over time."
        },
        {
            question: "Is my data secure on E-Exam?",
            answer: "We take data security seriously. Your login credentials and exam results are stored securely. However, for demo purposes, this is a simplified system. In production, we recommend additional security measures."
        },
        {
            question: "How do I reset my password?",
            answer: "Currently, you'll need to contact support or create a new account with a different email. In the future, we'll add a password reset feature."
        },
        {
            question: "Can I create custom exams as a teacher?",
            answer: "Yes! Teachers can create exams with custom questions, options, and correct answers. You can set the duration and target specific grades for student filtering."
        }
    ];

    return (
        <Layout>
            <section className="topics-section">
                <div className="container">
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <div className="faq-container">
                        {faqs.map((faq, idx) => (
                            <details key={idx} className="faq-item">
                                <summary className="faq-summary">
                                    {faq.question}
                                </summary>
                                <p className="faq-answer">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
