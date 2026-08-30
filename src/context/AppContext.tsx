import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Task, TimeBlock, Project, DSAProblem, DSAPattern, Roadmap, Skill, Resource, Note,
  Semester, CollegeAssignment, CollegeExam, CareerGoal, InternshipApplication,
  Achievement, Activity, EngineeringInsight, AppNotification, DSAConfidence, DSAStatus
} from '../types';
import {
  initialTasks, initialTimeBlocks, initialProjects, initialDSAProblems, initialDSAPatterns,
  initialRoadmaps, initialSkills, initialResources, initialNotes, initialSemesters,
  initialAssignments, initialExams, initialCareerGoals, initialInternships,
  initialAchievements, initialActivities, initialInsights, initialNotifications
} from '../data/initialData';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { processReviewResult } from '../utils/reviewEngine';
import { generateSmartDailyPlan } from '../utils/plannerEngine';

export type NavTab = 
  | 'dashboard' | 'today' | 'calendar' | 'inbox'
  | 'dsa' | 'roadmaps' | 'skills' | 'resources' | 'notes'
  | 'projects' | 'github'
  | 'college'
  | 'career'
  | 'analytics' | 'settings';

interface AppContextType {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;

  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;

  tasks: Task[];
  timeBlocks: TimeBlock[];
  projects: Project[];
  dsaProblems: DSAProblem[];
  dsaPatterns: DSAPattern[];
  roadmaps: Roadmap[];
  skills: Skill[];
  resources: Resource[];
  notes: Note[];
  semesters: Semester[];
  assignments: CollegeAssignment[];
  exams: CollegeExam[];
  careerGoals: CareerGoal[];
  internships: InternshipApplication[];
  achievements: Achievement[];
  activities: Activity[];
  insights: EngineeringInsight[];
  notifications: AppNotification[];

  // Modals
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  quickCaptureOpen: boolean;
  setQuickCaptureOpen: (open: boolean) => void;
  focusModeOpen: boolean;
  setFocusModeOpen: (open: boolean) => void;
  addProblemModalOpen: boolean;
  setAddProblemModalOpen: (open: boolean) => void;
  addResourceModalOpen: boolean;
  setAddResourceModalOpen: (open: boolean) => void;
  noteEditorModalOpen: boolean;
  setNoteEditorModalOpen: (open: boolean) => void;
  planMyDayModalOpen: boolean;
  setPlanMyDayModalOpen: (open: boolean) => void;
  reviewDeckModalOpen: boolean;
  setReviewDeckModalOpen: (open: boolean) => void;
  weeklyReviewWizardOpen: boolean;
  setWeeklyReviewWizardOpen: (open: boolean) => void;

  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addTimeBlock: (block: Omit<TimeBlock, 'id'>) => void;
  toggleTimeBlock: (id: string) => void;
  addDsaProblem: (problem: Omit<DSAProblem, 'id' | 'reviewCount'>) => void;
  handleProcessReview: (problemId: string, result: 'CORRECT' | 'HINT' | 'FAILED') => void;
  addProject: (project: Omit<Project, 'id' | 'progressPercent' | 'activityHistory' | 'health'>) => void;
  toggleMilestone: (projectId: string, milestoneId: string) => void;
  addResource: (resource: Omit<Resource, 'id'>) => void;
  addNote: (note: Omit<Note, 'id' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  addInternship: (app: Omit<InternshipApplication, 'id'>) => void;
  updateInternshipStatus: (id: string, status: InternshipApplication['status']) => void;
  updateSubjectAttendance: (subjectId: string, delta: number) => void;
  runPlanMyDay: () => void;
  logActivity: (type: Activity['type'], description: string) => void;
  markNotificationRead: (id: string) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('engos_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const setTheme = (newTheme: 'dark' | 'light') => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    localStorage.setItem('engos_theme', theme);
    const root = document.documentElement;
    const body = document.body;
    root.setAttribute('data-theme', theme);
    body.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      body.classList.remove('dark');
      body.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      body.classList.remove('light');
      body.classList.add('dark');
    }
  }, [theme]);

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');

  const [tasks, setTasks] = useState<Task[]>(() => loadFromStorage('engos_tasks', initialTasks));
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>(() => loadFromStorage('engos_timeblocks', initialTimeBlocks));
  const [projects, setProjects] = useState<Project[]>(() => loadFromStorage('engos_projects', initialProjects));
  const [dsaProblems, setDsaProblems] = useState<DSAProblem[]>(() => loadFromStorage('engos_dsa_problems', initialDSAProblems));
  const [dsaPatterns, setDsaPatterns] = useState<DSAPattern[]>(() => loadFromStorage('engos_dsa_patterns', initialDSAPatterns));
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>(() => loadFromStorage('engos_roadmaps', initialRoadmaps));
  const [skills, setSkills] = useState<Skill[]>(() => loadFromStorage('engos_skills', initialSkills));
  const [resources, setResources] = useState<Resource[]>(() => loadFromStorage('engos_resources', initialResources));
  const [notes, setNotes] = useState<Note[]>(() => loadFromStorage('engos_notes', initialNotes));
  const [semesters, setSemesters] = useState<Semester[]>(() => loadFromStorage('engos_semesters', initialSemesters));
  const [assignments, setAssignments] = useState<CollegeAssignment[]>(() => loadFromStorage('engos_assignments', initialAssignments));
  const [exams, setExams] = useState<CollegeExam[]>(() => loadFromStorage('engos_exams', initialExams));
  const [careerGoals, setCareerGoals] = useState<CareerGoal[]>(() => loadFromStorage('engos_career_goals', initialCareerGoals));
  const [internships, setInternships] = useState<InternshipApplication[]>(() => loadFromStorage('engos_internships', initialInternships));
  const [achievements, setAchievements] = useState<Achievement[]>(() => loadFromStorage('engos_achievements', initialAchievements));
  const [activities, setActivities] = useState<Activity[]>(() => loadFromStorage('engos_activities', initialActivities));
  const [insights, setInsights] = useState<EngineeringInsight[]>(() => loadFromStorage('engos_insights', initialInsights));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => loadFromStorage('engos_notifications', initialNotifications));

  // Modals state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [quickCaptureOpen, setQuickCaptureOpen] = useState(false);
  const [focusModeOpen, setFocusModeOpen] = useState(false);
  const [addProblemModalOpen, setAddProblemModalOpen] = useState(false);
  const [addResourceModalOpen, setAddResourceModalOpen] = useState(false);
  const [noteEditorModalOpen, setNoteEditorModalOpen] = useState(false);
  const [planMyDayModalOpen, setPlanMyDayModalOpen] = useState(false);
  const [reviewDeckModalOpen, setReviewDeckModalOpen] = useState(false);
  const [weeklyReviewWizardOpen, setWeeklyReviewWizardOpen] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => { saveToStorage('engos_tasks', tasks); }, [tasks]);
  useEffect(() => { saveToStorage('engos_timeblocks', timeBlocks); }, [timeBlocks]);
  useEffect(() => { saveToStorage('engos_projects', projects); }, [projects]);
  useEffect(() => { saveToStorage('engos_dsa_problems', dsaProblems); }, [dsaProblems]);
  useEffect(() => { saveToStorage('engos_notes', notes); }, [notes]);
  useEffect(() => { saveToStorage('engos_internships', internships); }, [internships]);
  useEffect(() => { saveToStorage('engos_resources', resources); }, [resources]);
  useEffect(() => { saveToStorage('engos_semesters', semesters); }, [semesters]);

  // Actions
  const logActivity = (type: Activity['type'], description: string) => {
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      type,
      description,
      timestamp: 'Just now'
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: `t-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTasks(prev => [newTask, ...prev]);
    logActivity(task.category === 'DSA' ? 'DSA' : task.category === 'Project' ? 'Project' : 'College', `Added task: "${newTask.title}"`);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const completed = !t.completed;
        if (completed) {
          logActivity(t.category === 'DSA' ? 'DSA' : 'System', `Completed task: "${t.title}"`);
        }
        return { ...t, completed };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addTimeBlock = (block: Omit<TimeBlock, 'id'>) => {
    const newBlock: TimeBlock = {
      ...block,
      id: `tb-${Date.now()}`
    };
    setTimeBlocks(prev => [...prev, newBlock]);
  };

  const toggleTimeBlock = (id: string) => {
    setTimeBlocks(prev => prev.map(tb => tb.id === id ? { ...tb, completed: !tb.completed } : tb));
  };

  const addDsaProblem = (problem: Omit<DSAProblem, 'id' | 'reviewCount'>) => {
    const newProblem: DSAProblem = {
      ...problem,
      id: `dsa-${Date.now()}`,
      reviewCount: 1,
      dateSolved: new Date().toISOString().split('T')[0]
    };
    setDsaProblems(prev => [newProblem, ...prev]);
    logActivity('DSA', `Added & Solved DSA problem: "${newProblem.name}" (${newProblem.difficulty})`);
  };

  const handleProcessReview = (problemId: string, result: 'CORRECT' | 'HINT' | 'FAILED') => {
    setDsaProblems(prev => prev.map(p => {
      if (p.id === problemId) {
        const processed = processReviewResult(p, result);
        logActivity('DSA', `Reviewed "${p.name}" -> ${result} (Status: ${processed.updatedStatus})`);
        return {
          ...p,
          status: processed.updatedStatus,
          confidence: processed.updatedConfidence,
          nextReviewDate: processed.updatedNextReview,
          reviewCount: processed.updatedCount
        };
      }
      return p;
    }));
  };

  const addProject = (project: Omit<Project, 'id' | 'progressPercent' | 'activityHistory' | 'health'>) => {
    const newProj: Project = {
      ...project,
      id: `p-${Date.now()}`,
      progressPercent: 0,
      health: 'HEALTHY',
      activityHistory: [{ date: 'Just now', message: 'Project initialized.' }]
    };
    setProjects(prev => [newProj, ...prev]);
    logActivity('Project', `Created new engineering project: "${newProj.name}"`);
  };

  const toggleMilestone = (projectId: string, milestoneId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        const updatedMilestones = p.milestones.map(m => m.id === milestoneId ? { ...m, completed: !m.completed } : m);
        const completedCount = updatedMilestones.filter(m => m.completed).length;
        const progressPercent = Math.round((completedCount / updatedMilestones.length) * 100);
        return {
          ...p,
          milestones: updatedMilestones,
          progressPercent,
          activityHistory: [{ date: 'Just now', message: `Updated milestone progress to ${progressPercent}%` }, ...p.activityHistory]
        };
      }
      return p;
    }));
  };

  const addResource = (resource: Omit<Resource, 'id'>) => {
    const newRes: Resource = { ...resource, id: `r-${Date.now()}` };
    setResources(prev => [newRes, ...prev]);
    logActivity('Learning', `Added resource: "${newRes.title}"`);
  };

  const addNote = (note: Omit<Note, 'id' | 'updatedAt'>) => {
    const newNote: Note = {
      ...note,
      id: `n-${Date.now()}`,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setNotes(prev => [newNote, ...prev]);
    logActivity('Learning', `Created technical note: "${newNote.title}"`);
  };

  const updateNote = (id: string, updated: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updated, updatedAt: new Date().toISOString().split('T')[0] } : n));
  };

  const addInternship = (app: Omit<InternshipApplication, 'id'>) => {
    const newApp: InternshipApplication = { ...app, id: `ia-${Date.now()}` };
    setInternships(prev => [newApp, ...prev]);
    logActivity('System', `Added internship application for ${newApp.company}`);
  };

  const updateInternshipStatus = (id: string, status: InternshipApplication['status']) => {
    setInternships(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };

  const updateSubjectAttendance = (subjectId: string, delta: number) => {
    setSemesters(prev => prev.map(sem => ({
      ...sem,
      subjects: sem.subjects.map(sub => sub.id === subjectId ? { ...sub, attendancePercent: Math.min(100, Math.max(0, sub.attendancePercent + delta)) } : sub)
    })));
  };

  const runPlanMyDay = () => {
    const plan = generateSmartDailyPlan(tasks, timeBlocks);
    setTimeBlocks(prev => [...prev, ...plan.generatedTimeBlocks]);
    logActivity('System', 'Generated smart AI daily schedule from open tasks');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const resetAllData = () => {
    setTasks(initialTasks);
    setTimeBlocks(initialTimeBlocks);
    setProjects(initialProjects);
    setDsaProblems(initialDSAProblems);
    setDsaPatterns(initialDSAPatterns);
    setRoadmaps(initialRoadmaps);
    setSkills(initialSkills);
    setResources(initialResources);
    setNotes(initialNotes);
    setSemesters(initialSemesters);
    setAssignments(initialAssignments);
    setExams(initialExams);
    setCareerGoals(initialCareerGoals);
    setInternships(initialInternships);
    setAchievements(initialAchievements);
    setActivities(initialActivities);
    setInsights(initialInsights);
    setNotifications(initialNotifications);
  };

  return (
    <AppContext.Provider value={{
      theme, setTheme, toggleTheme,
      activeTab, setActiveTab,
      tasks, timeBlocks, projects, dsaProblems, dsaPatterns, roadmaps, skills, resources, notes,
      semesters, assignments, exams, careerGoals, internships, achievements, activities, insights, notifications,
      commandPaletteOpen, setCommandPaletteOpen,
      quickCaptureOpen, setQuickCaptureOpen,
      focusModeOpen, setFocusModeOpen,
      addProblemModalOpen, setAddProblemModalOpen,
      addResourceModalOpen, setAddResourceModalOpen,
      noteEditorModalOpen, setNoteEditorModalOpen,
      planMyDayModalOpen, setPlanMyDayModalOpen,
      reviewDeckModalOpen, setReviewDeckModalOpen,
      weeklyReviewWizardOpen, setWeeklyReviewWizardOpen,
      addTask, toggleTask, deleteTask, addTimeBlock, toggleTimeBlock, addDsaProblem, handleProcessReview,
      addProject, toggleMilestone, addResource, addNote, updateNote, addInternship, updateInternshipStatus,
      updateSubjectAttendance, runPlanMyDay, logActivity, markNotificationRead, resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
