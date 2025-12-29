import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { facultyData } from "./Faculties";
import "./FacultyProfile.css";

export function FacultyProfile() {
    const { id } = useParams();
    const faculty = facultyData.find((f) => f.id === parseInt(id, 10));

    if (!faculty) return <Layout><div className="container"><p>Faculty not found</p></div></Layout>;

    return (
        <Layout>
            <div className="container faculty-profile-container">
                <div className="faculty-profile-wrapper">
                    <img
                        src={faculty.image}
                        alt={faculty.name}
                        className="faculty-profile-image"
                    />
                    <div className="faculty-profile-content">
                        <h2 className="faculty-profile-name">{faculty.name}</h2>
                        {faculty.role && <p className="faculty-info"><strong>Role:</strong> {faculty.role}</p>}
                        <p className="faculty-info"><strong>Department:</strong> {faculty.department}</p>
                        {faculty.qualification && <p className="faculty-info"><strong>Qualification:</strong> {faculty.qualification}</p>}
                        <p className="faculty-info"><strong>Experience:</strong> {faculty.experience}</p>
                        {faculty.subjects && (
                            <div className="faculty-subjects">
                                <h4 className="faculty-subjects-title">Subjects</h4>
                                <p className="faculty-subjects-text">{faculty.subjects}</p>
                            </div>
                        )}
                        {faculty.career && <p className="faculty-career"><strong>Career Highlights:</strong> {faculty.career}</p>}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
