import Layout from "../components/Layout";
import "./Home.css";

export default function Home() {
    return (
        <Layout>
          
            <section className="hero-section">
                <div className="container hero-container">
                    <div>
                        <span className="hero-accent">E-Learning Platform</span>
                        <h1 className="hero-title">
                            Smart Learning <br />
                            Deeper & More <span className="hero-accent">Amazing</span>
                        </h1>
                        <p className="hero-desc">
                            Conduct modern online exams with role-based access,
                            timed assessments, and automatic evaluation.
                        </p>
                    </div>

                    <div>
                        <img
                            src="https://media.istockphoto.com/id/1311107708/photo/focused-cute-stylish-african-american-female-student-with-afro-dreadlocks-studying-remotely.jpg?s=612x612&w=0&k=20&c=OwxBza5YzLWkE_2abTKqLLW4hwhmM2PW9BotzOMMS5w="
                            alt="student"
                            className="hero-image"
                        />
                    </div>
                </div>
            </section>

           
            <section className="about-section">
                <div className="container">
                    <div className="card about-card">
                        <h2 className="about-title">About E-Exam</h2>
                        <p className="about-intro">
                            E-Exam is a modern online examination platform built
                            for educators and students worldwide. Our mission is
                            to democratize access to reliable, secure, and
                            efficient online assessment tools that empower
                            teachers to create meaningful evaluations and help
                            students succeed in their learning journeys.
                        </p>
                    </div>

                    
                    <div className="vm-container">
                        <div className="vm-card vision-card">
                            <div className="vm-icon">🚀</div>
                            <h3>OUR VISION</h3>
                            <p>
                                We envision a world where distance is no barrier
                                to quality education. E-Exam enables seamless,
                                fair, and accessible assessments anytime,
                                anywhere for every learner.
                            </p>
                        </div>

                        <div className="vm-card mission-card">
                            <div className="vm-icon">🎯</div>
                            <h3>OUR MISSION</h3>
                            <p>
                                Our mission is to build a secure, intuitive, and
                                scalable examination platform using innovative
                                technology, automated evaluation, and real-time
                                insights for educators and institutions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
