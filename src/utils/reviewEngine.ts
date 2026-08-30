import type { DSAProblem, DSAConfidence, DSAStatus } from '../types';

export const REVIEW_INTERVALS = [1, 3, 7, 21, 45]; // days

export function calculateNextReviewDate(reviewCount: number): string {
  const intervalDays = REVIEW_INTERVALS[Math.min(reviewCount, REVIEW_INTERVALS.length - 1)];
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + intervalDays);
  return nextDate.toISOString().split('T')[0];
}

export function processReviewResult(
  problem: DSAProblem,
  result: 'CORRECT' | 'HINT' | 'FAILED'
): { updatedStatus: DSAStatus; updatedConfidence: DSAConfidence; updatedNextReview: string; updatedCount: number } {
  let count = problem.reviewCount + 1;
  let conf = problem.confidence;
  let status = problem.status;

  if (result === 'CORRECT') {
    conf = Math.min(5, conf + 1) as DSAConfidence;
    status = conf >= 4 ? 'Mastered' : 'Solved';
  } else if (result === 'HINT') {
    conf = Math.max(1, conf) as DSAConfidence;
    status = 'Solved';
  } else {
    // FAILED
    conf = Math.max(1, conf - 1) as DSAConfidence;
    status = 'Need Review';
    count = Math.max(0, count - 1); // Reset step back
  }

  const updatedNextReview = calculateNextReviewDate(count);

  return {
    updatedStatus: status,
    updatedConfidence: conf,
    updatedNextReview: updatedNextReview,
    updatedCount: count
  };
}

export function getProblemsDueForReview(problems: DSAProblem[]): DSAProblem[] {
  const today = new Date().toISOString().split('T')[0];
  return problems.filter(p => {
    if (p.status === 'Mastered') return false;
    if (p.status === 'Need Review') return true;
    if (p.nextReviewDate && p.nextReviewDate <= today) return true;
    return false;
  });
}
