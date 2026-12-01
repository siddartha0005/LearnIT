import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProgressProvider } from "./ProgressContext";
import { ThemeProvider } from "./ThemeContext";
import { LearningProvider, useLearning } from "./LearningContext";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import AiTutorFloat from "./components/AiTutorFloat";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import LearningPaths from "./pages/LearningPaths";
import Achievements from "./pages/Achievements";
import Leaderboard from "./pages/Leaderboard";
import Certificates from "./pages/Certificates";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Inbox from "./pages/Inbox";

function LearnITApp() {
  const { user } = useLearning();

  if (!user) return <Login />;

  return (
    <BrowserRouter>
      <Navbar />
      <Toast />
      <AiTutorFloat />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/paths" element={user.role === "member" ? <LearningPaths /> : <Navigate to="/" replace />} />
          <Route path="/achievements" element={user.role === "member" ? <Achievements /> : <Navigate to="/" replace />} />
          <Route path="/leaderboard" element={user.role === "member" ? <Leaderboard /> : <Navigate to="/" replace />} />
          <Route path="/certificates" element={user.role === "member" ? <Certificates /> : <Navigate to="/" replace />} />
          <Route path="/admin" element={user.role === "admin" ? <Admin /> : <Navigate to="/" replace />} />
          <Route path="/inbox" element={user.role === "member" ? <Inbox /> : <Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <LearningProvider>
      <ThemeProvider>
        <ProgressProvider>
          <LearnITApp />
        </ProgressProvider>
      </ThemeProvider>
    </LearningProvider>
  );
}
