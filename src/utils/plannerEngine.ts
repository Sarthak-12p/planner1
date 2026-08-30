import type { Task, TimeBlock, CategoryType } from '../types';

export interface PlannedScheduleRecommendation {
  recommendedTasks: Task[];
  generatedTimeBlocks: TimeBlock[];
}

export function generateSmartDailyPlan(
  tasks: Task[],
  existingTimeBlocks: TimeBlock[],
  startTime: string = '08:00',
  endTime: string = '20:00'
): PlannedScheduleRecommendation {
  // 1. Filter unfinished tasks
  const openTasks = tasks.filter(t => !t.completed);

  // 2. Score tasks based on priority, urgency, duration
  const scoredTasks = openTasks.map(t => {
    let score = 0;
    if (t.priority === 'HIGH') score += 50;
    if (t.priority === 'MEDIUM') score += 30;
    if (t.priority === 'LOW') score += 10;

    if (t.deadline && t.deadline.toLowerCase().includes('today')) score += 40;
    if (t.deadline && t.deadline.toLowerCase().includes('tomorrow')) score += 20;

    if (t.category === 'DSA') score += 15;
    if (t.category === 'Project') score += 15;

    return { task: t, score };
  });

  // Sort descending by score
  scoredTasks.sort((a, b) => b.score - a.score);

  const recommendedTasks = scoredTasks.slice(0, 5).map(s => s.task);

  // 3. Generate time blocks starting from 08:00
  let currentHour = 8;
  let currentMinute = 0;

  const generatedTimeBlocks: TimeBlock[] = [];

  for (let i = 0; i < recommendedTasks.length; i++) {
    const t = recommendedTasks[i];
    const duration = t.estimatedMinutes || 45;

    const startStr = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;

    let endHour = currentHour;
    let endMinute = currentMinute + duration;
    if (endMinute >= 60) {
      endHour += Math.floor(endMinute / 60);
      endMinute = endMinute % 60;
    }

    const endStr = `${String(endHour).padStart(2, '0')}:${String(endMinute).padStart(2, '0')}`;

    generatedTimeBlocks.push({
      id: `smart-tb-${Date.now()}-${i}`,
      startTime: startStr,
      endTime: endStr,
      title: `${t.title}`,
      category: t.category,
      completed: false,
      taskId: t.id
    });

    // Add 15 min break
    currentHour = endHour;
    currentMinute = endMinute + 15;
    if (currentMinute >= 60) {
      currentHour += Math.floor(currentMinute / 60);
      currentMinute = currentMinute % 60;
    }
  }

  return {
    recommendedTasks,
    generatedTimeBlocks
  };
}
