import { createContext, useContext, useState } from "react";

const ProgressContext = createContext();

const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));

const ACHIEVEMENTS = [
  { id: "first_lesson", label: "First Step", desc: "Complete your first lesson", icon: "🎯", xp: 50 },
  { id: "first_course", label: "Graduate", desc: "Complete your first course", icon: "🎓", xp: 200 },
  { id: "xp_500", label: "XP Hunter", desc: "Earn 500 XP", icon: "⚡", xp: 100 },
  { id: "xp_1000", label: "Knowledge Seeker", desc: "Earn 1000 XP", icon: "🔥", xp: 150 },
  { id: "streak_3", label: "On a Roll", desc: "3-day learning streak", icon: "📅", xp: 75 },
  { id: "streak_7", label: "Week Warrior", desc: "7-day learning streak", icon: "🏅", xp: 200 },
  { id: "three_courses", label: "Collector", desc: "Complete 3 courses", icon: "💎", xp: 300 },
];

const XP_PER_LESSON = 20;

function checkAchievements(progress, xp, streak, unlockedIds) {
  const newlyUnlocked = [];
  const totalLessonsDone = Object.values(progress).reduce((s, c) => s + Object.keys(c).length, 0);
  const completedCourses = Object.values(progress).filter(c => c._completed).length;

  const checks = {
    first_lesson: totalLessonsDone >= 1,
    first_course: completedCourses >= 1,
    xp_500: xp >= 500,
    xp_1000: xp >= 1000,
    streak_3: streak >= 3,
    streak_7: streak >= 7,
    three_courses: completedCourses >= 3,
  };

  for (const [id, met] of Object.entries(checks)) {
    if (met && !unlockedIds.includes(id)) newlyUnlocked.push(id);
  }
  return newlyUnlocked;
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => load("lms_progress", {}));
  const [xp, setXp] = useState(() => load("lms_xp", 0));
  const [streak, setStreak] = useState(() => load("lms_streak", 0));
  const [lastDate, setLastDate] = useState(() => load("lms_last_date", null));
  const [unlockedAchievements, setUnlockedAchievements] = useState(() => load("lms_achievements", []));
  const [activity, setActivity] = useState(() => load("lms_activity", []));
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    if (lastDate === today) return streak;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const newStreak = lastDate === yesterday ? streak + 1 : 1;
    setStreak(newStreak);
    setLastDate(today);
    save("lms_streak", newStreak);
    save("lms_last_date", today);
    return newStreak;
  };

  const completeLesson = (courseId, lessonId, lessonTitle, courseTitle) => {
    const updated = {
      ...progress,
      [courseId]: { ...(progress[courseId] || {}), [lessonId]: true },
    };
    const newXp = xp + XP_PER_LESSON;
    const newStreak = updateStreak();

    const newActivity = [
      { text: `Completed "${lessonTitle}" in ${courseTitle}`, time: Date.now(), xp: XP_PER_LESSON },
      ...activity.slice(0, 19),
    ];

    const newUnlocked = checkAchievements(updated, newXp, newStreak, unlockedAchievements);
    const allUnlocked = [...unlockedAchievements, ...newUnlocked];

    setProgress(updated);
    setXp(newXp);
    setActivity(newActivity);
    setUnlockedAchievements(allUnlocked);

    save("lms_progress", updated);
    save("lms_xp", newXp);
    save("lms_activity", newActivity);
    save("lms_achievements", allUnlocked);

    if (newUnlocked.length > 0) {
      const ach = ACHIEVEMENTS.find(a => a.id === newUnlocked[0]);
      showToast(`🏆 Achievement unlocked: ${ach.label}! +${ach.xp} XP`);
    }
  };

  const markCourseComplete = (courseId, courseTitle) => {
    const updated = { ...progress, [courseId]: { ...(progress[courseId] || {}), _completed: true } };
    const bonusXp = xp + 100;
    const newActivity = [
      { text: `🎓 Finished course: ${courseTitle}`, time: Date.now(), xp: 100 },
      ...activity.slice(0, 19),
    ];
    const newUnlocked = checkAchievements(updated, bonusXp, streak, unlockedAchievements);
    const allUnlocked = [...unlockedAchievements, ...newUnlocked];

    setProgress(updated);
    setXp(bonusXp);
    setActivity(newActivity);
    setUnlockedAchievements(allUnlocked);

    save("lms_progress", updated);
    save("lms_xp", bonusXp);
    save("lms_activity", newActivity);
    save("lms_achievements", allUnlocked);
  };

  const getCourseProgress = (course) => {
    const done = Object.keys(progress[course.id] || {}).filter(k => k !== "_completed").length;
    return Math.round((done / course.lessons.length) * 100);
  };

  const getLevel = () => {
    const level = Math.floor(xp / 300) + 1;
    const currentLevelXp = (level - 1) * 300;
    const nextLevelXp = level * 300;
    const levelProgress = Math.round(((xp - currentLevelXp) / 300) * 100);
    return { level, levelProgress, xpToNext: nextLevelXp - xp };
  };

  return (
    <ProgressContext.Provider value={{
      progress, xp, streak, activity, unlockedAchievements,
      completeLesson, markCourseComplete, getCourseProgress,
      getLevel, ACHIEVEMENTS, toast,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
