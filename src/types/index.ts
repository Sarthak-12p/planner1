export type CategoryType = 'DSA' | 'Project' | 'College' | 'C++' | 'Backend' | 'Systems' | 'AI' | 'Revision' | 'Career' | 'General';

export type PriorityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Task {
  id: string;
  title: string;
  category: CategoryType;
  priority: PriorityLevel;
  estimatedMinutes: number;
  completed: boolean;
  deadline?: string;
  relatedEntityId?: string; // project ID, goal ID, or DSA ID
  relatedEntityType?: 'project' | 'goal' | 'dsa' | 'college';
  createdAt: string;
}

export interface TimeBlock {
  id: string;
  startTime: string; // e.g. "08:00"
  endTime: string;   // e.g. "09:00"
  title: string;
  category: CategoryType;
  completed: boolean;
  notes?: string;
  taskId?: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}

export type ProjectHealthStatus = 'HEALTHY' | 'AT_RISK' | 'BLOCKED';

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  goal: string;
  status: 'Idea' | 'Planning' | 'Active' | 'Paused' | 'Completed' | 'Archived';
  health: ProjectHealthStatus;
  startDate: string;
  deadline: string;
  progressPercent: number;
  githubUrl?: string;
  demoUrl?: string;
  architectureNotes?: string;
  milestones: ProjectMilestone[];
  activityHistory: { date: string; message: string }[];
}

export type DSADifficulty = 'Easy' | 'Medium' | 'Hard';
export type DSAStatus = 'Not Started' | 'Attempted' | 'Solved' | 'Need Review' | 'Mastered';
export type DSAConfidence = 1 | 2 | 3 | 4 | 5;

export interface DSAProblem {
  id: string;
  name: string;
  platform: 'LeetCode' | 'Codeforces' | 'GeeksforGeeks' | 'InterviewBit' | 'Custom';
  url: string;
  difficulty: DSADifficulty;
  topic: string;
  subtopic?: string;
  pattern: string;
  company?: string[];
  timeComplexity?: string;
  spaceComplexity?: string;
  status: DSAStatus;
  confidence: DSAConfidence;
  notes?: string;
  solutionCode?: string;
  dateSolved?: string;
  nextReviewDate?: string;
  reviewCount: number;
  mistakes?: string;
  tags: string[];
}

export interface DSAPattern {
  id: string;
  name: string;
  description: string;
  solvedCount: number;
  totalCount: number;
  masteryPercent: number;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  topics: string[];
  estimatedHours: number;
  completed: boolean;
  progressPercent: number;
  resourceIds?: string[];
  projectIds?: string[];
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  category: string;
  targetGoal: string;
  stages: RoadmapStage[];
  overallProgress: number;
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface Skill {
  id: string;
  name: string;
  category: 'Programming' | 'Algorithms' | 'Systems' | 'AI / ML' | 'DevOps & Tools';
  currentLevel: number; // 1 to 100
  targetLevel: number;  // 1 to 100
  levelLabel: SkillLevel;
  relatedResourceIds: string[];
  relatedProjectIds: string[];
  relatedDsaTopics: string[];
  relatedSubjectIds: string[];
  lastPracticed: string;
  nextRecommendedAction: string;
}

export type ResourceType = 'YouTube' | 'Course' | 'Book' | 'Doc' | 'GitHub' | 'Article' | 'Paper' | 'PDF' | 'Website';
export type ResourceStatus = 'Saved' | 'Currently Learning' | 'Completed' | 'Abandoned';

export interface Resource {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  topic: string;
  skillName: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: ResourceStatus;
  rating?: number; // 1-5
  notes?: string;
  progressPercent: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  relatedSkill?: string;
  relatedProject?: string;
  relatedSubject?: string;
  relatedDsaTopic?: string;
  updatedAt: string;
}

export interface CollegeSubject {
  id: string;
  code: string;
  name: string;
  professor: string;
  credits: number;
  attendancePercent: number;
  targetAttendancePercent: number;
  currentGrade: string;
  targetGrade: string;
  completionPercent: number;
  linkedSkills: string[];
  topics: string[];
  syllabusNotes?: string;
}

export interface Semester {
  id: string;
  yearNumber: 1 | 2 | 3 | 4;
  semesterNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  title: string;
  gpa: number;
  credits: number;
  subjects: CollegeSubject[];
  isCurrent: boolean;
}

export interface CollegeAssignment {
  id: string;
  subjectId: string;
  subjectName: string;
  title: string;
  dueDate: string;
  weightage: number; // percentage
  status: 'Pending' | 'In Progress' | 'Submitted' | 'Graded';
  score?: string;
}

export interface CollegeExam {
  id: string;
  subjectId: string;
  subjectName: string;
  title: string;
  date: string;
  venue: string;
  syllabusCovered: string;
}

export interface CareerGoal {
  id: string;
  title: string;
  targetDate: string;
  priority: PriorityLevel;
  progressPercent: number;
  milestones: { title: string; completed: boolean }[];
  health: '🟢 On Track' | '🟡 At Risk' | '🔴 Falling Behind';
}

export type InternshipStatus = 'Wishlist' | 'Preparing' | 'Applied' | 'OA' | 'Interview' | 'Offer' | 'Rejected';

export interface InternshipApplication {
  id: string;
  company: string;
  position: string;
  location: string;
  appliedDate: string;
  deadline: string;
  status: InternshipStatus;
  interviewStage?: string;
  referral: boolean;
  notes?: string;
  jobUrl?: string;
  salaryOrStipend?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'DSA' | 'Projects' | 'Open Source' | 'College' | 'Career';
  date: string;
  description: string;
  badgeIcon: string;
  unlocked: boolean;
}

export interface Activity {
  id: string;
  type: 'DSA' | 'Project' | 'College' | 'Learning' | 'System';
  description: string;
  timestamp: string;
}

export interface EngineeringInsight {
  id: string;
  type: 'warning' | 'info' | 'success';
  message: string;
  actionText?: string;
  actionKey?: string;
}

export interface WeeklyReview {
  id: string;
  weekEndingDate: string;
  accomplishments: string;
  blockers: string;
  lessonsLearned: string;
  nextWeekFocus: string;
  dsaSolvedCount: number;
  projectHours: number;
  collegeHours: number;
  learningHours: number;
  consistencyScore: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'review' | 'deadline' | 'insight' | 'academic';
  read: boolean;
  timestamp: string;
}
