import { useProgress } from "../ProgressContext";
import { useLearning } from "../LearningContext";
import { useRef } from "react";

function Certificate({ course, level }) {
  const ref = useRef();
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const print = () => {
    const win = window.open("", "_blank");
    win.document.write(`
      <html><head><title>Certificate - ${course.title}</title>
      <style>
        body { margin: 0; font-family: Georgia, serif; background: #fff; }
        .cert { width: 900px; margin: 40px auto; padding: 60px; border: 12px double #6366f1;
          text-align: center; position: relative; }
        .cert-top { font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #6366f1; }
        .cert-title { font-size: 42px; font-weight: bold; margin: 16px 0 8px; color: #1a1a2e; }
        .cert-sub { font-size: 18px; color: #555; margin-bottom: 32px; }
        .cert-name { font-size: 36px; color: #6366f1; border-bottom: 2px solid #6366f1;
          display: inline-block; padding-bottom: 4px; margin: 8px 0 24px; }
        .cert-course { font-size: 22px; font-weight: bold; color: #1a1a2e; margin: 8px 0; }
        .cert-meta { font-size: 14px; color: #888; margin-top: 8px; }
        .cert-footer { margin-top: 48px; display: flex; justify-content: space-between; font-size: 13px; color: #aaa; }
        .cert-seal { font-size: 48px; }
      </style></head>
      <body><div class="cert">
        <p class="cert-top">Certificate of Completion</p>
        <div class="cert-seal">🎓</div>
        <h1 class="cert-title">LearnIT</h1>
        <p class="cert-sub">This certifies that</p>
        <p class="cert-name">Learner</p>
        <p class="cert-sub">has successfully completed</p>
        <p class="cert-course">${course.title}</p>
        <p class="cert-meta">${course.category} · ${course.level} · ${course.duration}</p>
        <div class="cert-footer"><span>Issued: ${date}</span><span>LearnIT Platform</span></div>
      </div></body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="cert-card" ref={ref}>
      <div className="cert-card-inner">
        <div className="cert-card-top">
          <span className="cert-icon">🎓</span>
          <div className="cert-badge-label">Certificate of Completion</div>
        </div>
        <h3 className="cert-course-title">{course.title}</h3>
        <div className="cert-tags">
          <span className="badge">{course.category}</span>
          <span className="badge level">{course.level}</span>
        </div>
        <p className="cert-date meta">Issued {date}</p>
      </div>
      <button className="lesson-btn cert-print-btn" onClick={print}>🖨 Print / Save PDF</button>
    </div>
  );
}

export default function Certificates() {
  const { getCourseProgress, getLevel } = useProgress();
  const { courses } = useLearning();
  const completed = courses.filter(c => getCourseProgress(c) === 100);
  const { level } = getLevel();

  return (
    <div className="page">
      <h1>My Certificates 🎓</h1>
      <p className="subtitle">Certificates earned by completing courses.</p>
      {completed.length === 0 ? (
        <div className="empty-state">
          <span>📜</span>
          <p>No certificates yet. Complete a course to earn one!</p>
        </div>
      ) : (
        <div className="certs-grid">
          {completed.map(c => <Certificate key={c.id} course={c} level={level} />)}
        </div>
      )}
    </div>
  );
}
