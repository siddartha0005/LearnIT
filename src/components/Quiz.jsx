import { useState } from "react";

export default function Quiz({ questions, onPass, onClose }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [wrong, setWrong] = useState(false);

  const q = questions[current];

  const submit = () => {
    if (selected === null) return;
    const correct = selected === q.answer;
    const newScore = correct ? score + 1 : score;
    if (current + 1 < questions.length) {
      setScore(newScore);
      setCurrent(current + 1);
      setSelected(null);
      setWrong(false);
    } else {
      setScore(newScore);
      setFinished(true);
    }
    if (!correct) setWrong(true);
  };

  const passed = score >= 2;

  if (finished) {
    return (
      <div className="quiz-overlay">
        <div className="quiz-modal">
          <div className={`quiz-result ${passed ? "pass" : "fail"}`}>
            <span className="quiz-result-icon">{passed ? "🎉" : "😅"}</span>
            <h2>{passed ? "Quiz Passed!" : "Not quite..."}</h2>
            <p>{score}/{questions.length} correct</p>
            <p className="meta">{passed ? "Lesson marked complete! +20 XP" : "You need 2/3 to pass. Try again!"}</p>
            {passed
              ? <button className="lesson-btn" onClick={onPass}>Claim XP →</button>
              : <button className="lesson-btn" onClick={onClose}>Retry Quiz</button>
            }
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-overlay">
      <div className="quiz-modal">
        <div className="quiz-header">
          <span className="quiz-progress">{current + 1} / {questions.length}</span>
          <button className="quiz-close" onClick={onClose}>✕</button>
        </div>
        <div className="quiz-track">
          {questions.map((_, i) => (
            <div key={i} className={`quiz-track-dot ${i < current ? "done" : i === current ? "active" : ""}`} />
          ))}
        </div>
        <p className="quiz-question">{q.q}</p>
        <div className="quiz-options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`quiz-option ${selected === i ? "selected" : ""}`}
              onClick={() => setSelected(i)}
            >
              <span className="quiz-opt-letter">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          ))}
        </div>
        {wrong && selected !== null && <p className="quiz-wrong">✗ Incorrect — try the next question!</p>}
        <button className="lesson-btn quiz-submit" onClick={submit} disabled={selected === null}>
          {current + 1 < questions.length ? "Next →" : "Finish"}
        </button>
      </div>
    </div>
  );
}
