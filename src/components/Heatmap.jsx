export default function Heatmap({ activity }) {
  const today = new Date();
  const days = 105; // 15 weeks
  const cells = Array.from({ length: days }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (days - 1 - i));
    return d.toDateString();
  });

  const countMap = {};
  activity.forEach(a => {
    const day = new Date(a.time).toDateString();
    countMap[day] = (countMap[day] || 0) + 1;
  });

  const getLevel = (count) => {
    if (!count) return 0;
    if (count === 1) return 1;
    if (count <= 3) return 2;
    if (count <= 5) return 3;
    return 4;
  };

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  return (
    <div className="heatmap-wrap">
      <p className="topics-label">Learning Activity</p>
      <div className="heatmap-grid">
        {weeks.map((week, wi) => (
          <div key={wi} className="heatmap-col">
            {week.map((day, di) => (
              <div
                key={di}
                className={`heatmap-cell level-${getLevel(countMap[day])}`}
                title={`${day}: ${countMap[day] || 0} activities`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="heatmap-legend">
        <span className="meta">Less</span>
        {[0,1,2,3,4].map(l => <div key={l} className={`heatmap-cell level-${l}`} />)}
        <span className="meta">More</span>
      </div>
    </div>
  );
}
