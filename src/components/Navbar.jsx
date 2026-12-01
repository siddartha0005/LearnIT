import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useProgress } from "../ProgressContext";
import { useTheme } from "../ThemeContext";
import { useLearning } from "../LearningContext";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const { xp, streak, getLevel } = useProgress();
  const { theme, toggle } = useTheme();
  const { user, courses, messages, signOut } = useLearning();
  const { level, levelProgress } = getLevel();
  const hasMessages = user.role === "member"
    && messages.some((message) => message.recipient === "all" || message.recipient === user.email);

  const results = query.length > 1
    ? courses.filter(c => c.title.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : [];

  const go = (id) => { navigate(`/courses/${id}`); setQuery(""); setShowResults(false); };

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">🎓 LearnIT</NavLink>

      <div className="search-wrap">
        <input
          className="search-input"
          placeholder="🔍 Search courses..."
          value={query}
          onChange={e => { setQuery(e.target.value); setShowResults(true); }}
          onBlur={() => setTimeout(() => setShowResults(false), 150)}
        />
        {showResults && results.length > 0 && (
          <div className="search-dropdown">
            {results.map(c => (
              <div key={c.id} className="search-result" onMouseDown={() => go(c.id)}>
                <span>{c.title}</span>
                <span className="meta">{c.category}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="nav-right">
        {user.role === "member" && <>
          <div className="xp-pill" title={`Level ${level} · ${levelProgress}% to next level`}>
            <span className="xp-level">Lv.{level}</span>
            <div className="xp-bar-bg"><div className="xp-bar-fill" style={{ width: `${levelProgress}%` }} /></div>
            <span className="xp-val">⚡{xp}</span>
          </div>
        </>}
        {user.role === "member" && streak > 0 && <div className="streak-pill">🔥 {streak}</div>}
        <button className="theme-toggle" onClick={toggle} title="Toggle theme">
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <div className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          {user.role === "member" && <>
            <NavLink to="/paths">Paths</NavLink>
            <NavLink to="/achievements">Achievements</NavLink>
            <NavLink to="/leaderboard">Leaderboard</NavLink>
            <NavLink to="/certificates">Certificates</NavLink>
          </>}
          {user.role === "admin" && <NavLink to="/admin">Manage</NavLink>}
          {hasMessages && <NavLink to="/inbox">Messages</NavLink>}
        </div>
        <button className="signout-btn" onClick={signOut} title={user.email}>
          {user.role === "admin" ? "Admin" : "Member"} · Sign out
        </button>
      </div>
    </nav>
  );
}
