import { useState } from "react";
import AiTutor from "./AiTutor";

export default function AiTutorFloat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="ai-float-panel">
          <AiTutor onClose={() => setOpen(false)} />
        </div>
      )}
      <button
        className={`ai-float-btn ${open ? "active" : ""}`}
        onClick={() => setOpen(o => !o)}
        title="Ask AI Tutor"
      >
        {open ? "✕" : "✦"}
      </button>
    </>
  );
}
