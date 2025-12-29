import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import CreateExam from "./pages/CreateExam";
import TakeExam from "./pages/TakeExam";
import Result from "./pages/Result";
import Home from "./pages/Home";
import Topics from "./pages/Topics";
import TopicDetail from "./pages/TopicDetail";
import Faculties from "./pages/Faculties";
import { FacultyProfile } from "./pages/FacultyProfile";
import FAQ from "./pages/FAQ";
import QuestionBank from "./pages/QuestionBank";
import ContactUs from "./pages/ContactUs";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topics" element={<Topics />} />
        <Route path="/topics/:topic" element={<TopicDetail />} />
        <Route path="/faculties" element={<Faculties />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/question-bank" element={<QuestionBank />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/create-exam" element={<CreateExam />} />
        <Route path="/exam/:id" element={<TakeExam />} />
        <Route path="/result" element={<Result />} />
        <Route path="/faculty/:id" element={<FacultyProfile />} />
      </Routes>
    </BrowserRouter>
  );
}
