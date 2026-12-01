import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { useLearning } from "../LearningContext";
import quizzes from "../quizzes";
import { useProgress } from "../ProgressContext";
import ProgressBar from "../components/ProgressBar";
import Quiz from "../components/Quiz";
import AiTutor from "../components/AiTutor";

const loadNotes = () => JSON.parse(localStorage.getItem("lms_notes") || "{}");
const saveNotes = (n) => localStorage.setItem("lms_notes", JSON.stringify(n));

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses } = useLearning();
  const course = courses.find((c) => c.id === Number(id));
  const { progress, completeLesson, markCourseComplete, getCourseProgress } = useProgress();
  const prevPercent = useRef(null);
  const [expanded, setExpanded] = useState(null);
  const [quizLesson, setQuizLesson] = useState(null);
  const [notes, setNotes] = useState(loadNotes);

  const percent = course ? getCourseProgress(course) : 0;

  useEffect(() => {
    if (!course) return;
    if (prevPercent.current !== null && prevPercent.current < 100 && percent === 100) {
      confetti({ particleCount: 160, spread: 80, origin: { y: 0.6 } });
      markCourseComplete(course.id, course.title);
    }
    prevPercent.current = percent;
  }, [course, markCourseComplete, percent]);

  if (!course) return <div className="page"><h2>Course not found.</h2></div>;

  const done = progress[course.id] || {};

  const toggle = (lessonId) => setExpanded(expanded === lessonId ? null : lessonId);

  const handleMarkComplete = (e, lesson) => {
    e.stopPropagation();
    if (done[lesson.id]) return;
    const qs = quizzes[course.id]?.[lesson.id];
    if (qs) setQuizLesson(lesson);
    else completeLesson(course.id, lesson.id, lesson.title, course.title);
  };

  const handleQuizPass = () => {
    completeLesson(course.id, quizLesson.id, quizLesson.title, course.title);
    setQuizLesson(null);
  };

  const updateNote = (key, val) => {
    const updated = { ...notes, [key]: val };
    setNotes(updated);
    saveNotes(updated);
  };

  return (
    <div className="page">
      {quizLesson && (
        <Quiz
          questions={quizzes[course.id][quizLesson.id]}
          onPass={handleQuizPass}
          onClose={() => setQuizLesson(null)}
        />
      )}

      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="course-hero">
        <img src={course.thumbnail} alt={course.title} className="hero-img" />
        <div className="hero-info">
          <div>
            <span className="badge">{course.category}</span>
            <span className="badge level">{course.level}</span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <p className="meta">⏱ {course.duration} · {course.lessons.length} lessons · ⚡ +20 XP per lesson</p>
          <ProgressBar percent={percent} />
          {percent === 100 && <div className="completed-badge">🏆 Course Completed! +100 Bonus XP</div>}
        </div>
      </div>

      <h2>Lessons</h2>
      <div className="lessons-list">
        {course.lessons.map((lesson, i) => {
          const isCompleted = !!done[lesson.id];
          const isOpen = expanded === lesson.id;
          const noteKey = `${course.id}_${lesson.id}`;
          const hasQuiz = !!quizzes[course.id]?.[lesson.id];

          return (
            <div key={lesson.id} className={`lesson-item expandable ${isCompleted ? "completed" : ""} ${isOpen ? "open" : ""}`}>
              <div className="lesson-header" onClick={() => toggle(lesson.id)}>
                <div className="lesson-left">
                  <span className="lesson-num">{isCompleted ? "✓" : i + 1}</span>
                  <div>
                    <p className="lesson-title">{lesson.title}</p>
                    <span className="meta">
                      ⏱ {lesson.duration} · ⚡ +20 XP · {lesson.topics.length} topics
                      {hasQuiz && <span className="quiz-tag">📝 Quiz</span>}
                    </span>
                  </div>
                </div>
                <div className="lesson-right">
                  <button
                    className={`lesson-btn ${isCompleted ? "done" : ""}`}
                    onClick={(e) => handleMarkComplete(e, lesson)}
                    disabled={isCompleted}
                  >
                    {isCompleted ? "✓ Done" : hasQuiz ? "Take Quiz" : "Mark Complete"}
                  </button>
                  <span className={`chevron ${isOpen ? "up" : ""}`}>›</span>
                </div>
              </div>

              {isOpen && (
                <div className="topics-panel">
                  <div className="lesson-body">
                    <div className="yt-wrapper">
                      <iframe
                        src={`https://www.youtube.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1`}
                        title={lesson.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="topics-side">
                      <p className="topics-label">Topics covered</p>
                      <ul className="topics-list vertical">
                        {lesson.topics.map((topic, ti) => (
                          <li key={ti} className="topic-item">
                            <span className="topic-dot" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                      <a
                        className="yt-link"
                        href={`https://www.youtube.com/watch?v=${lesson.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        ↗ Open on YouTube
                      </a>
                    </div>
                  </div>

                  <div className="notes-panel">
                    <p className="topics-label">📝 My Notes</p>
                    <textarea
                      className="notes-textarea"
                      placeholder="Write your notes for this lesson..."
                      value={notes[noteKey] || ""}
                      onChange={(e) => updateNote(noteKey, e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>

                  <div className="ai-tutor-lesson-wrap" onClick={e => e.stopPropagation()}>
                    <AiTutor course={course} lesson={lesson} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
