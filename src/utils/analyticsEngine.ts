import type { Task, TimeBlock, DSAProblem, Project, CollegeSubject, Semester, EngineeringInsight } from '../types';

export function calculateConsistencyScore(
  tasks: Task[],
  timeBlocks: TimeBlock[],
  dsaProblems: DSAProblem[],
  projects: Project[]
): number {
  if (tasks.length === 0) return 85;

  // Task completion ratio (40% weight)
  const completedTasks = tasks.filter(t => t.completed).length;
  const taskRatio = (completedTasks / tasks.length) * 40;

  // Time block execution (30% weight)
  const completedTB = timeBlocks.filter(tb => tb.completed).length;
  const tbRatio = timeBlocks.length > 0 ? (completedTB / timeBlocks.length) * 30 : 25;

  // DSA activity (15% weight)
  const solvedDsa = dsaProblems.filter(p => p.status === 'Solved' || p.status === 'Mastered').length;
  const dsaRatio = Math.min(15, (solvedDsa / 10) * 15);

  // Project progress velocity (15% weight)
  const activeProjects = projects.filter(p => p.status === 'Active');
  const healthyProjects = activeProjects.filter(p => p.health === 'HEALTHY').length;
  const projRatio = activeProjects.length > 0 ? (healthyProjects / activeProjects.length) * 15 : 12;

  const score = Math.round(taskRatio + tbRatio + dsaRatio + projRatio);
  return Math.min(100, Math.max(0, score));
}

export function calculateOverallCgpa(semesters: Semester[]): {
  currentCgpa: number;
  totalCreditsCompleted: number;
  requiredGpaForTarget: number;
} {
  const completedSems = semesters.filter(s => s.gpa > 0);
  let totalGradePoints = 0;
  let totalCreditsCompleted = 0;

  completedSems.forEach(s => {
    totalGradePoints += s.gpa * s.credits;
    totalCreditsCompleted += s.credits;
  });

  const currentCgpa = totalCreditsCompleted > 0 ? Number((totalGradePoints / totalCreditsCompleted).toFixed(2)) : 8.7;

  // Target CGPA 9.2 across 160 total credits (8 semesters * ~20 credits)
  const totalTargetCredits = 160;
  const remainingCredits = Math.max(1, totalTargetCredits - totalCreditsCompleted);
  const targetTotalPoints = 9.2 * totalTargetCredits;
  const requiredRemainingPoints = targetTotalPoints - totalGradePoints;
  const requiredGpaForTarget = Number((requiredRemainingPoints / remainingCredits).toFixed(2));

  return {
    currentCgpa,
    totalCreditsCompleted,
    requiredGpaForTarget: Math.min(10.0, Math.max(0, requiredGpaForTarget))
  };
}

export function generateDynamicInsights(
  dsaProblems: DSAProblem[],
  projects: Project[],
  subjects: CollegeSubject[]
): EngineeringInsight[] {
  const insights: EngineeringInsight[] = [];

  // Check review due
  const today = new Date().toISOString().split('T')[0];
  const dueReviews = dsaProblems.filter(p => p.status === 'Need Review' || (p.nextReviewDate && p.nextReviewDate <= today));
  if (dueReviews.length > 0) {
    insights.push({
      id: 'dyn-ins-1',
      type: 'warning',
      message: `You have ${dueReviews.length} DSA problem(s) due for spaced repetition review (${dueReviews.map(p => p.name).slice(0, 2).join(', ')}).`,
      actionText: 'Open Review Deck',
      actionKey: 'dsa'
    });
  }

  // Check project health
  const blockedProjects = projects.filter(p => p.health === 'BLOCKED' || p.health === 'AT_RISK');
  if (blockedProjects.length > 0) {
    insights.push({
      id: 'dyn-ins-2',
      type: 'warning',
      message: `Project "${blockedProjects[0].name}" is currently marked ${blockedProjects[0].health === 'AT_RISK' ? 'At Risk' : 'Blocked'}. Review upcoming milestones.`,
      actionText: 'View Project',
      actionKey: 'projects'
    });
  }

  // Check low attendance
  const lowAttendanceSubject = subjects.find(s => s.attendancePercent < s.targetAttendancePercent);
  if (lowAttendanceSubject) {
    insights.push({
      id: 'dyn-ins-3',
      type: 'warning',
      message: `Attendance in ${lowAttendanceSubject.name} (${lowAttendanceSubject.attendancePercent}%) is below your target (${lowAttendanceSubject.targetAttendancePercent}%).`,
      actionText: 'View Subject',
      actionKey: 'college'
    });
  }

  // Add positive momentum insight
  insights.push({
    id: 'dyn-ins-4',
    type: 'success',
    message: 'DSA Pattern Binary Search mastery is at 83%. Great problem-solving consistency!',
    actionText: 'View Skills',
    actionKey: 'skills'
  });

  return insights;
}
