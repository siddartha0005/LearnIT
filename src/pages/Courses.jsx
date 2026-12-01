import { useState } from "react";
import { useLearning } from "../LearningContext";
import CourseCard from "../components/CourseCard";

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function Courses() {
  const { courses } = useLearning();
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All");
  const categories = ["All", ...new Set(courses.map((course) => course.category))];

  const filtered = courses.filter(
    (c) =>
      (cat === "All" || c.category === cat) &&
      (level === "All" || c.level === level)
  );

  return (
    <div className="page">
      <h1>All Courses</h1>
      <div className="filters">
        <div className="filter-group">
          <label>Category</label>
          <div className="chips">
            {categories.map((c) => (
              <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <label>Level</label>
          <div className="chips">
            {levels.map((l) => (
              <button key={l} className={`chip ${level === l ? "active" : ""}`} onClick={() => setLevel(l)}>{l}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="meta">{filtered.length} course{filtered.length !== 1 ? "s" : ""} found</p>
      <div className="grid">{filtered.map((c) => <CourseCard key={c.id} course={c} />)}</div>
    </div>
  );
}
