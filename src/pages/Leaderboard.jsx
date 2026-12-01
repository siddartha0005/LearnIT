import { useProgress } from "../ProgressContext";

const MOCK_USERS = [
  { name: "Alex Chen",     avatar: "🧑‍💻", xp: 2840 },
  { name: "Priya Sharma",  avatar: "👩‍🔬", xp: 2510 },
  { name: "Marcus Lee",    avatar: "🧑‍🎨", xp: 2200 },
  { name: "Sofia Rossi",   avatar: "👩‍💼", xp: 1980 },
  { name: "James Okafor",  avatar: "🧑‍🏫", xp: 1750 },
  { name: "Yuki Tanaka",   avatar: "👩‍💻", xp: 1540 },
  { name: "Liam Murphy",   avatar: "🧑‍🔧", xp: 1320 },
  { name: "Aisha Patel",   avatar: "👩‍🎓", xp: 1100 },
  { name: "Carlos Vega",   avatar: "🧑‍🚀", xp: 890  },
  { name: "Emma Wilson",   avatar: "👩‍🔬", xp: 640  },
];

const MEDAL = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const { xp } = useProgress();

  const allUsers = [...MOCK_USERS, { name: "You", avatar: "⭐", xp, isMe: true }]
    .sort((a, b) => b.xp - a.xp);

  const myRank = allUsers.findIndex(u => u.isMe) + 1;
  const top3 = allUsers.slice(0, 3);
  const rest = allUsers.slice(3);

  return (
    <div className="page">
      <h1>Leaderboard 🏆</h1>
      <p className="subtitle">See how you stack up against other learners.</p>

      <div className="podium">
        {[top3[1], top3[0], top3[2]].map((u, i) => {
          const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
          return (
            <div key={u.name} className={`podium-item rank-${rank} ${u.isMe ? "is-me" : ""}`}>
              <span className="podium-avatar">{u.avatar}</span>
              <span className="podium-medal">{MEDAL[rank - 1]}</span>
              <p className="podium-name">{u.name}</p>
              <p className="podium-xp">⚡ {u.xp} XP</p>
              <div className={`podium-block h${rank}`} />
            </div>
          );
        })}
      </div>

      <div className="lb-my-rank">
        Your rank: <strong>#{myRank}</strong> out of {allUsers.length} learners
      </div>

      <div className="lb-list">
        {allUsers.map((u, i) => (
          <div key={u.name} className={`lb-row ${u.isMe ? "is-me" : ""}`}>
            <span className="lb-rank">{i < 3 ? MEDAL[i] : `#${i + 1}`}</span>
            <span className="lb-avatar">{u.avatar}</span>
            <span className="lb-name">{u.name}{u.isMe && <span className="you-tag">You</span>}</span>
            <div className="lb-bar-wrap">
              <div className="lb-bar" style={{ width: `${Math.min((u.xp / allUsers[0].xp) * 100, 100)}%` }} />
            </div>
            <span className="lb-xp">⚡ {u.xp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
