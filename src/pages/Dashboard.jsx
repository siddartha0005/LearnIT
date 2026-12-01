import { useProgress } from "../ProgressContext";
import { learningPaths } from "../data";
import { useLearning } from "../LearningContext";
import CourseCard from "../components/CourseCard";
import Heatmap from "../components/Heatmap";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function AdminDashboard() {
  const { courses, users, messages } = useLearning();
  const members = users.filter((user) => user.role === "member");

  return (
    <div className="page">
      <div className="dash-header">
        <div>
          <h1>Admin dashboard</h1>
          <p className="subtitle">Manage LearnIT courses and support your members.</p>
        </div>
        <Link className="primary-btn admin-action" to="/admin">Open admin workspace →</Link>
      </div>
      <div className="stats-row">
        {[
          { num: courses.length, label: "Total Courses" },
          { num: members.length, label: "Members" },
          { num: messages.length, label: "Messages Sent" },
          { num: users.filter((user) => user.role === "admin").length, label: "Admins" },
        ].map(({ num, label }) => (
          <div key={label} className="stat-card">
            <span className="stat-num">{num}</span><span>{label}</span>
          </div>
        ))}
      </div>
      <h2>Courses</h2>
      <div className="grid">{courses.map((course) => <CourseCard key={course.id} course={course} />)}</div>
    </div>
  );
}

function AnimatedNum({ target }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (target === 0) return;
    let start = 0;
    const step = Math.ceil(target / 30);
    const t = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(start);
      if (start >= target) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
  }, [target]);
  return <>{val}</>;
}

function timeAgo(ts) {
  const diff = Date.now() - ts;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

function MemberDashboard() {
  const { courses } = useLearning();
  const { getCourseProgress, xp, streak, activity, getLevel } = useProgress();
  const navigate = useNavigate();
  const { level, levelProgress, xpToNext } = getLevel();

  const inProgress = courses.filter((c) => { const p = getCourseProgress(c); return p > 0 && p < 100; });
  const completed = courses.filter((c) => getCourseProgress(c) === 100);

  return (
    <div className="page">
      <div className="dash-header">
        <div>
          <h1>Welcome back 👋</h1>
          <p className="subtitle">Pick up where you left off or explore something new.</p>
        </div>
        <div className="dash-level-pill">
          <span className="level-badge-sm">Lv.{level}</span>
          <div>
            <p className="dash-xp-text">⚡ <strong>{xp} XP</strong> · {xpToNext} to next level</p>
            <div className="level-bar-bg sm"><div className="level-bar-fill" style={{ width: `${levelProgress}%` }} /></div>
          </div>
          {streak > 0 && <span className="streak-badge">🔥 {streak} day streak</span>}
        </div>
      </div>

      <div className="stats-row">
        {[
          { num: courses.length, label: "Total Courses" },
          { num: inProgress.length, label: "In Progress" },
          { num: completed.length, label: "Completed" },
          { num: learningPaths.length, label: "Learning Paths" },
        ].map(({ num, label }) => (
          <div key={label} className="stat-card">
            <span className="stat-num"><AnimatedNum target={num} /></span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="dash-body">
        <div className="dash-main">
          {inProgress.length > 0 && (
            <>
              <h2>Continue Learning</h2>
              <div className="grid">{inProgress.map((c) => <CourseCard key={c.id} course={c} />)}</div>
            </>
          )}
          <h2>All Courses</h2>
          <div className="grid">{courses.map((c) => <CourseCard key={c.id} course={c} />)}</div>
        </div>

        <div className="dash-sidebar">
          <h2>Recent Activity</h2>
          {activity.length === 0
            ? <p className="meta">No activity yet. Start a course!</p>
            : <div className="activity-feed">
                {activity.slice(0, 8).map((a, i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-dot" />
                    <div>
                      <p className="activity-text">{a.text}</p>
                      <span className="meta">+{a.xp} XP · {timeAgo(a.time)}</span>
                    </div>
                  </div>
                ))}
              </div>
          }

          <Heatmap activity={activity} />

          <h2 style={{ marginTop: "2rem" }}>Learning Paths</h2>
          <div className="paths-sidebar">
            {learningPaths.map((path) => (
              <div key={path.id} className="path-card-sm" onClick={() => navigate("/paths")}>
                <span>{path.icon}</span>
                <div>
                  <p>{path.title}</p>
                  <span className="meta">{path.courseIds.length} courses</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useLearning();
  return user.role === "admin" ? <AdminDashboard /> : <MemberDashboard />;
}
