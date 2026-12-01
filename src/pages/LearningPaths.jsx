import { useNavigate } from "react-router-dom";
import { learningPaths } from "../data";
import { useLearning } from "../LearningContext";
import { useProgress } from "../ProgressContext";
import ProgressBar from "../components/ProgressBar";

export default function LearningPaths() {
  const { courses } = useLearning();
  const navigate = useNavigate();
  const { getCourseProgress } = useProgress();

  return (
    <div className="page">
      <h1>Learning Paths</h1>
      <p className="subtitle">Structured journeys to help you reach your goals.</p>
      <div className="paths-detail-grid">
        {learningPaths.map((path) => {
          const pathCourses = path.courseIds
            .map((id) => courses.find((course) => course.id === id))
            .filter(Boolean);
          const avgProgress = Math.round(
            pathCourses.reduce((sum, course) => sum + getCourseProgress(course), 0)
            / Math.max(pathCourses.length, 1)
          );
          return (
            <div key={path.id} className="path-detail-card">
              <div className="path-header">
                <span className="path-icon-lg">{path.icon}</span>
                <div>
                  <h2>{path.title}</h2>
                  <p>{path.description}</p>
                </div>
              </div>
              {pathCourses.length > 0 && <ProgressBar percent={avgProgress} />}
              <div className="path-courses">
                {pathCourses.length === 0 && <p className="meta">Courses in this path are not currently available.</p>}
                {pathCourses.map((course, i) => (
                  <div key={course.id} className="path-course-item" onClick={() => navigate(`/courses/${course.id}`)}>
                    <span className="step-num">{i + 1}</span>
                    <div className="path-course-info">
                      <p>{course.title}</p>
                      <span className="meta">{course.level} · {course.duration}</span>
                    </div>
                    <span className="path-course-progress">{getCourseProgress(course)}%</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
