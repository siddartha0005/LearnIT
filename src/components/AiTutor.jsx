import { useState, useRef, useEffect } from "react";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;

function buildSystemPrompt(course, lesson) {
  if (course && lesson) {
    return `You are an expert AI tutor for the LearnIT platform. The student is currently studying:
Course: "${course.title}" (${course.category} · ${course.level})
Lesson: "${lesson.title}"
Topics in this lesson: ${lesson.topics.join(", ")}

Your role:
- Answer questions clearly and concisely related to this lesson and course
- Give practical code examples when relevant
- If asked something outside this topic, gently redirect back
- Keep responses focused and educational
- Use simple language appropriate for a ${course.level} level learner`;
  }
  return `You are an expert AI tutor for the LearnIT platform — a learning management system covering Programming, Frontend, Backend, Cloud, DevOps, Data Science, and Design. Answer student questions clearly, concisely, and with practical examples. Keep responses educational and focused.`;
}

export default function AiTutor({ course, lesson, onClose }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: course && lesson
        ? `Hi! I'm your AI tutor for **${lesson.title}**. Ask me anything about this lesson — concepts, code examples, or anything that's unclear! 🎓`
        : `Hi! I'm your AI tutor. Ask me anything about your courses — concepts, code, career advice, or anything you're stuck on! 🎓`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Build conversation: prepend system prompt as first user/model exchange
      const systemPrompt = buildSystemPrompt(course, lesson);
      const allContents = [
        { role: "user",  parts: [{ text: systemPrompt }] },
        { role: "model", parts: [{ text: "Understood! I'm ready to help." }] },
        ...messages.slice(1).map(m => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        })),
        { role: "user", parts: [{ text }] },
      ];

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: allContents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
        }),
      });

      const data = await res.json();

      if (data.error) {
        const errMsg = data.error.message || "API error";
        setMessages(prev => [...prev, { role: "assistant", text: `⚠️ API Error: ${errMsg}` }]);
        return;
      }

      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text
        || "Sorry, I couldn't get a response. Please try again.";

      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", text: `⚠️ Network error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const renderText = (text) =>
    text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br/>");

  return (
    <div className="ai-tutor-panel">
      <div className="ai-tutor-header">
        <div className="ai-tutor-title">
          <span className="ai-tutor-icon">✦</span>
          <div>
            <p className="ai-tutor-name">AI Tutor</p>
            {course && lesson && <p className="ai-tutor-context">{lesson.title}</p>}
          </div>
        </div>
        {onClose && (
          <button className="ai-tutor-close" onClick={onClose}>✕</button>
        )}
      </div>

      <div className="ai-tutor-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`ai-msg ${msg.role}`}>
            {msg.role === "assistant" && <span className="ai-msg-avatar">✦</span>}
            <div
              className="ai-msg-bubble"
              dangerouslySetInnerHTML={{ __html: renderText(msg.text) }}
            />
          </div>
        ))}
        {loading && (
          <div className="ai-msg assistant">
            <span className="ai-msg-avatar">✦</span>
            <div className="ai-msg-bubble ai-typing">
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="ai-tutor-input-row">
        <textarea
          ref={inputRef}
          className="ai-tutor-input"
          placeholder="Ask a question..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          rows={1}
        />
        <button className="ai-tutor-send" onClick={send} disabled={!input.trim() || loading}>
          ↑
        </button>
      </div>
      <p className="ai-tutor-hint">Press Enter to send · Shift+Enter for new line</p>
    </div>
  );
}
