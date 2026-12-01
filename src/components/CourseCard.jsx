import { useNavigate } from "react-router-dom";
import ProgressBar from "./ProgressBar";
import { useProgress } from "../ProgressContext";

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const { getCourseProgress } = useProgress();
  const percent = getCourseProgress(course);

  return (
    <div className="card" onClick={() => navigate(`/courses/${course.id}`)}>
      <img src={course.thumbnail} alt={course.title} />
      <div className="card-body">
        <span className="badge">{course.category}</span>
        <span className="badge level">{course.level}</span>
        <h3>{course.title}</h3>
        <p className="meta">⏱ {course.duration} · {course.lessons.length} lessons</p>
        <ProgressBar percent={percent} />
      </div>
    </div>
  );
}
