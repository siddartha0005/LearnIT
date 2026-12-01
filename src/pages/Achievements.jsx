import { useProgress } from "../ProgressContext";

export default function Achievements() {
  const { unlockedAchievements, ACHIEVEMENTS, xp, streak, getLevel } = useProgress();
  const { level, levelProgress, xpToNext } = getLevel();

  return (
    <div className="page">
      <h1>Achievements</h1>
      <p className="subtitle">Track your milestones and earn rewards.</p>

      <div className="level-card">
        <div className="level-left">
          <span className="level-badge">Lv.{level}</span>
          <div>
            <p className="level-title">Level {level}</p>
            <p className="meta">{xpToNext} XP to next level</p>
          </div>
        </div>
        <div className="level-right">
          <div className="level-stats">
            <div><span className="stat-num">⚡ {xp}</span><span>Total XP</span></div>
            <div><span className="stat-num">🔥 {streak}</span><span>Day Streak</span></div>
            <div><span className="stat-num">{unlockedAchievements.length}/{ACHIEVEMENTS.length}</span><span>Unlocked</span></div>
          </div>
          <div className="level-bar-bg">
            <div className="level-bar-fill" style={{ width: `${levelProgress}%` }} />
          </div>
        </div>
      </div>

      <h2>Badges</h2>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map(ach => {
          const unlocked = unlockedAchievements.includes(ach.id);
          return (
            <div key={ach.id} className={`ach-card ${unlocked ? "unlocked" : "locked"}`}>
              <span className="ach-icon">{unlocked ? ach.icon : "🔒"}</span>
              <div className="ach-info">
                <p className="ach-label">{ach.label}</p>
                <p className="ach-desc">{ach.desc}</p>
                <span className="ach-xp">+{ach.xp} XP</span>
              </div>
              {unlocked && <span className="ach-check">✓</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
