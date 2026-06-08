import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CourseDetail from "./pages/CourseDetail";
import LearningCenter from "./pages/LearningCenter";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Home />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/learning" element={<LearningCenter />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </Router>
  );
}
