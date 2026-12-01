import { useLearning } from "../LearningContext";

export default function Inbox() {
  const { user, messages } = useLearning();
  const received = messages.filter((message) => message.recipient === "all" || message.recipient === user.email);

  return (
    <div className="page">
      <h1>Messages</h1>
      <p className="subtitle">Updates from the LearnIT admin team.</p>
      {received.length === 0
        ? <div className="empty-state"><span>✉️</span><p>You have no messages yet.</p></div>
        : <div className="inbox-list">
            {received.map((message) => (
              <article className="inbox-message" key={message.id}>
                <div className="inbox-message-header">
                  <h2>{message.subject}</h2>
                  <span className="meta">{new Date(message.sentAt).toLocaleString()}</span>
                </div>
                <p className="meta">From {message.sender}</p>
                <p className="inbox-message-body">{message.body}</p>
              </article>
            ))}
          </div>
      }
    </div>
  );
}
