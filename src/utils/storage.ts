export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Week {
  week: number;
  title: string;
  description: string;
  tasks: Task[];
}

export interface Roadmap {
  goal: string;
  skillLevel: string;
  weeks: Week[];
}

export interface QuizSession {
  id: string;
  topic: string;
  score: number; // percentage, e.g. 80
  correctCount: number;
  totalQuestions: number;
  date: string;
}

export interface InterviewSession {
  id: string;
  question: string;
  answer: string;
  score: number; // 1-10
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  date: string;
}

export interface DashboardStats {
  roadmapGoal: string | null;
  roadmapLevel: string | null;
  roadmapCompletion: number; // 0-100 percentage
  quizAverage: number; // 0-100 percentage
  quizCount: number;
  interviewAverage: number; // 1-10 scale average
  interviewCount: number;
}

const STORAGE_KEYS = {
  ROADMAP: 'skillforge_roadmap',
  QUIZZES: 'skillforge_quizzes',
  INTERVIEWS: 'skillforge_interviews'
};

// Safe localStorage checks (SSR friendly)
const isBrowser = () => typeof window !== 'undefined';

export function getRoadmap(): Roadmap | null {
  if (!isBrowser()) return null;
  const data = localStorage.getItem(STORAGE_KEYS.ROADMAP);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error parsing roadmap from local storage', e);
    return null;
  }
}

export function saveRoadmap(roadmap: Roadmap): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEYS.ROADMAP, JSON.stringify(roadmap));
}

export function updateTaskCompletion(weekNum: number, taskId: string, completed: boolean): Roadmap | null {
  const roadmap = getRoadmap();
  if (!roadmap) return null;

  roadmap.weeks = roadmap.weeks.map(week => {
    if (week.week === weekNum) {
      week.tasks = week.tasks.map(task => {
        if (task.id === taskId) {
          return { ...task, completed };
        }
        return task;
      });
    }
    return week;
  });

  saveRoadmap(roadmap);
  return roadmap;
}

export function clearRoadmap(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(STORAGE_KEYS.ROADMAP);
}

export function getQuizzes(): QuizSession[] {
  if (!isBrowser()) return [];
  const data = localStorage.getItem(STORAGE_KEYS.QUIZZES);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error parsing quizzes from local storage', e);
    return [];
  }
}

export function addQuizSession(session: Omit<QuizSession, 'id' | 'date'>): QuizSession {
  const quizzes = getQuizzes();
  const newSession: QuizSession = {
    ...session,
    id: 'q_' + Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString()
  };
  
  if (isBrowser()) {
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify([newSession, ...quizzes]));
  }
  return newSession;
}

export function getInterviews(): InterviewSession[] {
  if (!isBrowser()) return [];
  const data = localStorage.getItem(STORAGE_KEYS.INTERVIEWS);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error parsing interviews from local storage', e);
    return [];
  }
}

export function addInterviewSession(session: Omit<InterviewSession, 'id' | 'date'>): InterviewSession {
  const interviews = getInterviews();
  const newSession: InterviewSession = {
    ...session,
    id: 'i_' + Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString()
  };
  
  if (isBrowser()) {
    localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify([newSession, ...interviews]));
  }
  return newSession;
}

export function getDashboardStats(): DashboardStats {
  const roadmap = getRoadmap();
  const quizzes = getQuizzes();
  const interviews = getInterviews();

  // 1. Calculate Roadmap Completion
  let roadmapCompletion = 0;
  let roadmapGoal: string | null = null;
  let roadmapLevel: string | null = null;
  
  if (roadmap && roadmap.weeks && roadmap.weeks.length > 0) {
    roadmapGoal = roadmap.goal;
    roadmapLevel = roadmap.skillLevel;
    let totalTasks = 0;
    let completedTasks = 0;
    
    roadmap.weeks.forEach(week => {
      if (week.tasks) {
        totalTasks += week.tasks.length;
        completedTasks += week.tasks.filter(t => t.completed).length;
      }
    });

    roadmapCompletion = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  }

  // 2. Calculate Quiz Average
  const quizCount = quizzes.length;
  const quizAverage = quizCount > 0 
    ? Math.round(quizzes.reduce((sum, q) => sum + q.score, 0) / quizCount) 
    : 0;

  // 3. Calculate Interview Average
  const interviewCount = interviews.length;
  const interviewAverage = interviewCount > 0
    ? Math.round((interviews.reduce((sum, i) => sum + i.score, 0) / interviewCount) * 10) / 10
    : 0;

  return {
    roadmapGoal,
    roadmapLevel,
    roadmapCompletion,
    quizAverage,
    quizCount,
    interviewAverage,
    interviewCount
  };
}
