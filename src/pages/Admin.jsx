import { useState } from "react";
import { DEMO_ADMIN_EMAIL, useLearning } from "../LearningContext";

export default function Admin() {
  const { users, courses, messages, addCourse, removeCourse, updateUserRole, sendMessage } = useLearning();
  const [notice, setNotice] = useState("");
  const [memberSearch, setMemberSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [courseForm, setCourseForm] = useState({
    title: "", category: "", level: "Beginner", duration: "", description: "",
    lessonTitle: "", youtubeId: "", topics: "",
  });
  const [messageForm, setMessageForm] = useState({ recipient: "all", subject: "", body: "" });

  const updateCourseField = (event) => {
    setCourseForm({ ...courseForm, [event.target.name]: event.target.value });
  };

  const createCourse = (event) => {
    event.preventDefault();
    addCourse({
      title: courseForm.title.trim(),
      category: courseForm.category.trim(),
      level: courseForm.level,
      duration: courseForm.duration.trim(),
      description: courseForm.description.trim(),
      thumbnail: `https://placehold.co/400x220/4f46e5/fff?text=${encodeURIComponent(courseForm.title.trim())}`,
      lessons: [{
        id: 1,
        title: courseForm.lessonTitle.trim(),
        duration: "30m",
        youtubeId: courseForm.youtubeId.trim(),
        topics: courseForm.topics.split(",").map((topic) => topic.trim()).filter(Boolean),
      }],
    });
    setCourseForm({
      title: "", category: "", level: "Beginner", duration: "", description: "",
      lessonTitle: "", youtubeId: "", topics: "",
    });
    setNotice("Course added and published.");
  };

  const submitMessage = (event) => {
    event.preventDefault();
    sendMessage(messageForm.recipient, messageForm.subject.trim(), messageForm.body.trim());
    setMessageForm({ recipient: "all", subject: "", body: "" });
    setNotice("Message sent.");
  };

  const members = users.filter((entry) => entry.role === "member");
  const visibleUsers = users.filter((entry) =>
    entry.email.includes(memberSearch.trim().toLowerCase())
    && (roleFilter === "all" || entry.role === roleFilter)
  );

  const deleteCourse = (course) => {
    if (!window.confirm(`Remove "${course.title}" from the course catalog?`)) return;
    if (removeCourse(course.id)) setNotice(`Removed "${course.title}".`);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Admin workspace</h1>
        <p className="subtitle">Manage your catalog, member roles, and announcements.</p>
      </div>
      {notice && <p className="form-notice" role="status">{notice}</p>}
      <div className="stats-row">
        {[
          { num: courses.length, label: "Courses" },
          { num: members.length, label: "Members" },
          { num: messages.length, label: "Messages sent" },
          { num: users.filter((entry) => entry.role === "admin").length, label: "Admins" },
        ].map(({ num, label }) => (
          <div key={label} className="stat-card">
            <span className="stat-num">{num}</span><span>{label}</span>
          </div>
        ))}
      </div>

      <div className="admin-grid">
        <section className="admin-panel">
          <h2>Add a course</h2>
          <form className="admin-form" onSubmit={createCourse}>
            <label className="field-label" htmlFor="course-title">Course title</label>
            <input id="course-title" className="form-input" name="title" value={courseForm.title} onChange={updateCourseField} required />
            <div className="form-row">
              <div>
                <label className="field-label" htmlFor="course-category">Category</label>
                <input id="course-category" className="form-input" name="category" value={courseForm.category} onChange={updateCourseField} required />
              </div>
              <div>
                <label className="field-label" htmlFor="course-level">Level</label>
                <select id="course-level" className="form-input" name="level" value={courseForm.level} onChange={updateCourseField}>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                </select>
              </div>
            </div>
            <label className="field-label" htmlFor="course-duration">Duration</label>
            <input id="course-duration" className="form-input" name="duration" placeholder="e.g. 6h" value={courseForm.duration} onChange={updateCourseField} required />
            <label className="field-label" htmlFor="course-description">Description</label>
            <textarea id="course-description" className="form-input form-textarea" name="description" value={courseForm.description} onChange={updateCourseField} required />
            <label className="field-label" htmlFor="lesson-title">First lesson title</label>
            <input id="lesson-title" className="form-input" name="lessonTitle" value={courseForm.lessonTitle} onChange={updateCourseField} required />
            <label className="field-label" htmlFor="lesson-video">YouTube video ID</label>
            <input id="lesson-video" className="form-input" name="youtubeId" value={courseForm.youtubeId} onChange={updateCourseField} required />
            <label className="field-label" htmlFor="lesson-topics">Lesson topics (comma separated)</label>
            <input id="lesson-topics" className="form-input" name="topics" value={courseForm.topics} onChange={updateCourseField} />
            <button className="primary-btn" type="submit">＋ Publish course</button>
          </form>

          <h2 className="admin-section-heading">Course catalog ({courses.length})</h2>
          {courses.length === 0
            ? <p className="meta">No courses published yet.</p>
            : <div className="admin-course-list">
                {courses.map((course) => (
                  <div className="admin-course-row" key={course.id}>
                    <div>
                      <strong>{course.title}</strong>
                      <span className="meta">{course.category} · {course.level}</span>
                    </div>
                    <button className="remove-course-btn" type="button" onClick={() => deleteCourse(course)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>
          }
        </section>

        <section className="admin-panel">
          <h2>Message members</h2>
          <form className="admin-form" onSubmit={submitMessage}>
            <label className="field-label" htmlFor="message-recipient">Recipient</label>
            <select
              id="message-recipient"
              className="form-input"
              value={messageForm.recipient}
              onChange={(event) => setMessageForm({ ...messageForm, recipient: event.target.value })}
            >
              <option value="all">All members ({members.length})</option>
              {members.map((member) => <option key={member.email} value={member.email}>{member.email}</option>)}
            </select>
            <label className="field-label" htmlFor="message-subject">Subject</label>
            <input id="message-subject" className="form-input" value={messageForm.subject} onChange={(event) => setMessageForm({ ...messageForm, subject: event.target.value })} required />
            <label className="field-label" htmlFor="message-body">Message</label>
            <textarea id="message-body" className="form-input form-textarea message-body" value={messageForm.body} onChange={(event) => setMessageForm({ ...messageForm, body: event.target.value })} required />
            <button className="primary-btn" type="submit" disabled={members.length === 0}>✉ Send message</button>
            {members.length === 0 && <p className="meta">Members appear here after they sign in on this browser.</p>}
          </form>

          <h2>Member directory ({members.length})</h2>
          {users.length === 0
            ? <p className="meta">No users have signed in on this browser yet.</p>
            : <>
              <div className="directory-filters">
                <input
                  className="form-input"
                  type="search"
                  aria-label="Search users by email"
                  placeholder="Search email..."
                  value={memberSearch}
                  onChange={(event) => setMemberSearch(event.target.value)}
                />
                <select
                  className="form-input role-filter"
                  aria-label="Filter users by role"
                  value={roleFilter}
                  onChange={(event) => setRoleFilter(event.target.value)}
                >
                  <option value="all">All roles</option>
                  <option value="member">Members</option>
                  <option value="admin">Admins</option>
                </select>
              </div>
              <div className="member-list">
                {visibleUsers.length === 0
                  ? <p className="meta">No users match your filters.</p>
                  : visibleUsers.map((entry) => (
                  <div className="member-row" key={entry.email}>
                    <span>{entry.email}</span>
                    <select
                      className="form-input role-select"
                      value={entry.role}
                      onChange={(event) => updateUserRole(entry.email, event.target.value)}
                      disabled={entry.email === DEMO_ADMIN_EMAIL}
                      aria-label={`Role for ${entry.email}`}
                    >
                      <option value="member">Member</option><option value="admin">Admin</option>
                    </select>
                  </div>
                ))}
              </div>
            </>
          }
        </section>
      </div>
      <p className="demo-notice admin-demo-notice">
        Prototype data is stored only in this browser and is not protected by server-side permissions. Do not use real accounts or private messages.
      </p>
    </div>
  );
}
