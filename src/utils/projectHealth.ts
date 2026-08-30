import type { Project, ProjectHealthStatus } from '../types';

export function calculateProjectHealth(project: Project): ProjectHealthStatus {
  if (project.status === 'Completed' || project.status === 'Archived') {
    return 'HEALTHY';
  }

  const now = new Date();
  const deadline = new Date(project.deadline);
  const totalDays = Math.max(1, (deadline.getTime() - new Date(project.startDate).getTime()) / (1000 * 3600 * 24));
  const daysLeft = (deadline.getTime() - now.getTime()) / (1000 * 3600 * 24);

  // If past deadline and progress < 100%
  if (daysLeft < 0 && project.progressPercent < 100) {
    return 'BLOCKED';
  }

  const expectedProgress = Math.min(100, Math.max(0, ((totalDays - Math.max(0, daysLeft)) / totalDays) * 100));

  // If progress lags behind schedule by > 25%
  if (expectedProgress - project.progressPercent > 25) {
    return 'AT_RISK';
  }

  // Check if any milestone is overdue
  const hasOverdueMilestones = project.milestones.some(m => !m.completed && m.dueDate && new Date(m.dueDate) < now);
  if (hasOverdueMilestones) {
    return 'AT_RISK';
  }

  return 'HEALTHY';
}
