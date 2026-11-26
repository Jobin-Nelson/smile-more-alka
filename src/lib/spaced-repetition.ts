// Spaced Repetition Engine - SM-2 Algorithm Implementation
// Pure functions with no React dependencies

import type {
  SRState,
  AttemptRecord,
  QuestionId,
  QualityRating,
  QualityOption,
} from "../types/spaced-repetition";
import { QUALITY_OPTIONS, STORAGE_KEYS } from "../types/spaced-repetition";

// Re-export types and constants for convenience
export type {
  SRState,
  AttemptRecord,
  QuestionId,
  QualityRating,
  QualityOption,
};
export { QUALITY_OPTIONS, STORAGE_KEYS };

// SM-2 Constants
const DEFAULT_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;
const FIRST_INTERVAL = 1; // days
const SECOND_INTERVAL = 6; // days

/**
 * Create initial SR state for a new question
 */
export function createInitialState(questionId: QuestionId): SRState {
  const now = new Date();
  return {
    questionId,
    easeFactor: DEFAULT_EASE_FACTOR,
    interval: 0,
    repetitions: 0,
    nextReviewDate: now.toISOString(), // Due immediately
    totalAttempts: 0,
    correctAttempts: 0,
  };
}

/**
 * Calculate next SR state based on quality rating (SM-2 algorithm)
 *
 * SM-2 Algorithm (from Anki):
 * - Quality 0-5 (0=complete blackout, 5=perfect response)
 * - If quality >= 3 (correct):
 *   - repetitions = 0 → interval = 1 day
 *   - repetitions = 1 → interval = 6 days
 *   - repetitions > 1 → interval = previous_interval * easeFactor
 *   - easeFactor = easeFactor + (0.1 - (5-quality)*(0.08 + (5-quality)*0.02))
 *   - easeFactor = max(1.3, easeFactor)
 *   - repetitions++
 * - If quality < 3 (incorrect):
 *   - repetitions = 0
 *   - interval = 1 day
 *   - easeFactor unchanged
 * - nextReviewDate = now + interval days
 */
export function calculateNextState(
  currentState: SRState | null,
  quality: QualityRating,
): SRState {
  const now = new Date();
  const state = currentState ?? createInitialState("0-0"); // questionId will be set by caller

  // Clone state to avoid mutation
  const newState: SRState = { ...state };
  newState.totalAttempts += 1;
  newState.lastReviewed = now.toISOString();

  if (quality >= 3) {
    // Correct answer
    newState.correctAttempts += 1;

    if (newState.repetitions === 0) {
      newState.interval = FIRST_INTERVAL;
    } else if (newState.repetitions === 1) {
      newState.interval = SECOND_INTERVAL;
    } else {
      newState.interval = Math.round(newState.interval * newState.easeFactor);
    }

    // Update ease factor based on quality
    // SM-2 formula: EF' = EF + (0.1 - (5-q)*(0.08 + (5-q)*0.02))
    const q = quality;
    const easeFactorChange = 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02);
    newState.easeFactor = Math.max(
      MIN_EASE_FACTOR,
      newState.easeFactor + easeFactorChange,
    );

    newState.repetitions += 1;
  } else {
    // Incorrect answer - reset repetitions, keep ease factor
    newState.repetitions = 0;
    newState.interval = FIRST_INTERVAL;
  }

  // Calculate next review date
  const nextReview = new Date(now);
  nextReview.setDate(nextReview.getDate() + newState.interval);
  newState.nextReviewDate = nextReview.toISOString();

  return newState;
}

/**
 * Check if a question is due for review
 */
export function isDue(state: SRState, now: Date = new Date()): boolean {
  const reviewDate = new Date(state.nextReviewDate);
  return reviewDate <= now;
}

/**
 * Get all due question IDs from a map of states
 */
export function getDueQuestions(
  states: Map<QuestionId, SRState>,
): QuestionId[] {
  const now = new Date();
  const due: QuestionId[] = [];

  for (const [questionId, state] of states) {
    if (isDue(state, now)) {
      due.push(questionId);
    }
  }

  return due;
}

/**
 * Count due questions from a list of question IDs
 */
export function getDueCount(
  questionIds: QuestionId[],
  states: Map<QuestionId, SRState>,
): number {
  let count = 0;
  for (const id of questionIds) {
    const state = states.get(id);
    if (!state || isDue(state)) {
      count++;
    }
  }
  return count;
}

/**
 * Load SR states from localStorage
 */
export function loadSRStates(): Map<QuestionId, SRState> {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SR_STATES);
    if (!stored) return new Map();

    const parsed = JSON.parse(stored) as Record<string, SRState>;
    const map = new Map<QuestionId, SRState>();

    for (const [key, value] of Object.entries(parsed)) {
      map.set(key as QuestionId, value);
    }

    return map;
  } catch (error) {
    console.error("Failed to load SR states from localStorage:", error);
    return new Map();
  }
}

/**
 * Save SR states to localStorage
 */
export function saveSRStates(states: Map<QuestionId, SRState>): void {
  try {
    const obj = Object.fromEntries(states);
    localStorage.setItem(STORAGE_KEYS.SR_STATES, JSON.stringify(obj));
  } catch (error) {
    console.error("Failed to save SR states to localStorage:", error);
  }
}

/**
 * Load attempt history from localStorage
 */
export function loadAttemptHistory(): AttemptRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ATTEMPT_HISTORY);
    if (!stored) return [];
    return JSON.parse(stored) as AttemptRecord[];
  } catch (error) {
    console.error("Failed to load attempt history from localStorage:", error);
    return [];
  }
}

/**
 * Save attempt history to localStorage
 */
export function saveAttemptHistory(history: AttemptRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ATTEMPT_HISTORY, JSON.stringify(history));
  } catch (error) {
    console.error("Failed to save attempt history to localStorage:", error);
  }
}

/**
 * Generate question ID from year and question number
 */
export function generateQuestionId(year: number, num: number): QuestionId {
  return `${year}-${num}`;
}

/**
 * Parse question ID back to year and number
 */
export function parseQuestionId(
  questionId: QuestionId,
): { year: number; num: number } | null {
  const match = questionId.match(/^(\d+)-(\d+)$/);
  if (!match) return null;
  return { year: parseInt(match[1], 10), num: parseInt(match[2], 10) };
}

/**
 * Format next review date for display
 */
export function formatNextReview(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return "Due now";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays < 7) return `In ${diffDays} days`;
  if (diffDays < 30) return `In ${Math.ceil(diffDays / 7)} weeks`;
  return `In ${Math.ceil(diffDays / 30)} months`;
}

/**
 * Get interval description for display
 */
export function getIntervalDescription(interval: number): string {
  if (interval === 0) return "New";
  if (interval === 1) return "1 day";
  if (interval < 7) return `${interval} days`;
  if (interval < 30) return `${Math.round(interval / 7)} weeks`;
  return `${Math.round(interval / 30)} months`;
}
