import { createContext, useContext, useState } from "react";
import { courses as defaultCourses } from "./data";

const LearningContext = createContext(null);
export const DEMO_ADMIN_EMAIL = "admin@learnit.local";
export const DEMO_MEMBER_EMAIL = "learner@example.com";

const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const seededUsers = [
  {
    email: DEMO_ADMIN_EMAIL,
    role: "admin",
    passwordSalt: "f770839191fda8f69de8d2f73273f1e6",
    passwordHash: "173e2ca8d8f51cd4c71ac517cb1c47b20117a2995f301a2205ae12af70c38fc9",
  },
  {
    email: DEMO_MEMBER_EMAIL,
    role: "member",
    passwordSalt: "0f9a0bf5c70f1b5b0bd03e002e81d3c8",
    passwordHash: "617b2a8714f8e8242ea0f2410e8276230009734aaeb189215108181e86e665c1",
  },
];

async function hashPassword(password, saltHex) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const salt = Uint8Array.from(saltHex.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
    key,
    256
  );
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function createSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function loadUsers() {
  const savedUsers = load("lms_users", []);
  const defaults = seededUsers.map((seededUser) => {
    const savedUser = savedUsers.find((entry) => entry.email === seededUser.email);
    return {
      ...seededUser,
      ...savedUser,
      role: seededUser.email === DEMO_ADMIN_EMAIL ? "admin" : savedUser?.role || seededUser.role,
      passwordSalt: seededUser.passwordSalt,
      passwordHash: seededUser.passwordHash,
    };
  });
  const extraUsers = savedUsers.filter(
    (savedUser) => !seededUsers.some((seededUser) => seededUser.email === savedUser.email)
  );
  return [...defaults, ...extraUsers];
}

export function LearningProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [currentEmail, setCurrentEmail] = useState(() => localStorage.getItem("lms_current_user"));
  const [courses, setCourses] = useState(() => load("lms_courses", defaultCourses));
  const [messages, setMessages] = useState(() => load("lms_messages", []));

  const user = users.find((entry) => entry.email === currentEmail) || null;

  const signIn = async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    let matchedUser = users.find((entry) => entry.email === normalizedEmail);
    if (matchedUser?.passwordHash) {
      const candidateHash = await hashPassword(password, matchedUser.passwordSalt);
      if (candidateHash !== matchedUser.passwordHash) return false;
    } else {
      const passwordSalt = createSalt();
      const passwordHash = await hashPassword(password, passwordSalt);
      matchedUser = {
        ...(matchedUser || { email: normalizedEmail, role: "member" }),
        passwordSalt,
        passwordHash,
      };
      const updatedUsers = users.some((entry) => entry.email === normalizedEmail)
        ? users.map((entry) => entry.email === normalizedEmail ? matchedUser : entry)
        : [...users, matchedUser];
      setUsers(updatedUsers);
      save("lms_users", updatedUsers);
    }
    setCurrentEmail(matchedUser.email);
    localStorage.setItem("lms_current_user", matchedUser.email);
    return true;
  };

  const signOut = () => {
    setCurrentEmail(null);
    localStorage.removeItem("lms_current_user");
  };

  const addCourse = (course) => {
    const newCourse = { ...course, id: Math.max(0, ...courses.map((entry) => entry.id)) + 1 };
    const updatedCourses = [...courses, newCourse];
    setCourses(updatedCourses);
    save("lms_courses", updatedCourses);
  };

  const removeCourse = (courseId) => {
    const updatedCourses = courses.filter((course) => course.id !== courseId);
    if (updatedCourses.length === courses.length) return false;
    setCourses(updatedCourses);
    save("lms_courses", updatedCourses);
    return true;
  };

  const updateUserRole = (email, role) => {
    if (email === DEMO_ADMIN_EMAIL) return;
    const updatedUsers = users.map((entry) => entry.email === email ? { ...entry, role } : entry);
    setUsers(updatedUsers);
    save("lms_users", updatedUsers);
  };

  const sendMessage = (recipient, subject, body) => {
    const message = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      sender: user.email,
      recipient,
      subject,
      body,
      sentAt: Date.now(),
    };
    const updatedMessages = [message, ...messages];
    setMessages(updatedMessages);
    save("lms_messages", updatedMessages);
  };

  return (
    <LearningContext.Provider value={{
      user, users, courses, messages, signIn, signOut, addCourse, removeCourse, updateUserRole, sendMessage,
    }}>
      {children}
    </LearningContext.Provider>
  );
}

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (!context) throw new Error("useLearning must be used inside LearningProvider");
  return context;
};
