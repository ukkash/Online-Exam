import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import "./Faculties.css";

export const facultyData = [
    {
        id: 1,
        name: " jason John",
        role: "Lecturer",
        department: "Science",
        experience: "12+ Years Experience",
        subjects:"physics, Enviornmental Science",
        qualification:"PhD, Msc",
        image: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=500&h=350&fit=crop"
    },
    {
        id: 2,
        name: " Rahul ",
        role: "Lecturer",
        department: "Mathematics",
        experience: "10+ Years Experience",
        subjects:"Mathematics",
        qualification:"PhD, Msc",
        image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
    },
    {
        id: 3,
        name: " Sneha Nair",
        role: "Lecturer",
        department: "Science",
        experience: "8+ Years Experience",
        subjects:"Chemistry, Enviornmental Science",
        qualification:"PhD, Msc",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=350&fit=crop"
    },
    {
        id: 4,
        name: " Arjun Kumar",
        role: "Lecturer",
        department: "Engineering",
        experience: "9+ Years Experience",
        subjects:"physics, Computer science",
        qualification:"PhD, B.Tech",
        image: "https://images.pexels.com/photos/938639/pexels-photo-938639.jpeg"
    },
    {
        id: 5,
        name: " Priya Menon",
        role: "Lecturer",
        department: "Science",
        experience: "11+ Years Experience",
        subjects:"Biology, Enviornmental Science",
        qualification:"PhD, Msc",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=350&fit=crop"
    },
    {
        id: 6,
        name: " Karthik S",
        role: "Full Stack Development Trainer",
        department: "Engineering",
        experience: "7+ Years Experience",
        subjects:"Computer Science, Programming",
        qualification:"B.Tech",
        image: "https://images.pexels.com/photos/35233333/pexels-photo-35233333.jpeg"
    }
];

export default function Faculties() {
   
    const faculties = facultyData;

    const navigate = useNavigate();

    const handleProfile = (id) => {
        navigate(`/faculty/${id}`);
    };

    return (
        <Layout>
            <section className="topics-section">
                <div className="container">
                    <h2 className="section-title">Our Faculty Members</h2>
                    <div className="topics-grid">
                        {faculties.map((faculty) => (
                            <div key={faculty.name} className="topic-card">
                                <img
                                    src={faculty.image}
                                    alt={faculty.name}
                                    className="faculty-image"
                                />
                                <div>
                                    <h3 className="topic-title">{faculty.name}</h3>
                                    <p className="topic-desc">{faculty.role}</p>
                                    <p className="topic-desc"><strong>Department:</strong> {faculty.department}</p>
                                    <p className="topic-desc">{faculty.experience}</p>
                                </div>
                                <div className="topic-cta">
                                    <button
                                        className="topic-button"
                                        onClick={() => handleProfile(faculty.id)}
                                    >
                                        View Profile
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
