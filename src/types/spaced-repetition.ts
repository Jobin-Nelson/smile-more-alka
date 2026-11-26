// Spaced Repetition Type Definitions
// Based on SM-2 algorithm (Anki-style)

// Unique question identifier: "2023-1"
export type QuestionId = `${number}-${number}`;

// SM-2 algorithm state per question
export interface SRState {
  questionId: QuestionId;
  easeFactor: number; // Default 2.5, min 1.3
  interval: number; // Days until next review (0 = new)
  repetitions: number; // Successful consecutive recalls
  nextReviewDate: string; // ISO date string
  lastReviewed?: string; // ISO date string
  totalAttempts: number; // All attempts (correct + incorrect)
  correctAttempts: number; // Only correct attempts
}

// Attempt record for history/analytics
export interface AttemptRecord {
  questionId: QuestionId;
  timestamp: string; // ISO date string
  quality: number; // SM-2 quality rating 0-5
  responseTimeMs?: number; // Optional: time to answer
  isCorrect: boolean;
}

// SM-2 quality rating (0-5)
// 0 = Complete blackout
// 1 = Incorrect, but remembered on seeing answer
// 2 = Incorrect, but seemed familiar
// 3 = Correct, but with significant difficulty
// 4 = Correct, with some hesitation
// 5 = Perfect response
export type QualityRating = 0 | 1 | 2 | 3 | 4 | 5;

// UI-friendly quality options (subset of SM-2 ratings)
export interface QualityOption {
  quality: QualityRating;
  label: string;
  description: string;
  color: "red" | "orange" | "blue" | "green";
}

// Default quality options for UI (4 buttons)
export const QUALITY_OPTIONS: QualityOption[] = [
  { quality: 1, label: "Again", description: "< 1 min", color: "red" },
  { quality: 3, label: "Hard", description: "< 10 min", color: "orange" },
  { quality: 4, label: "Good", description: "< 1 day", color: "blue" },
  { quality: 5, label: "Easy", description: "4+ days", color: "green" },
];

// Storage keys
export const STORAGE_KEYS = {
  SR_STATES: "smile-more-sr-states",
  ATTEMPT_HISTORY: "smile-more-attempt-history",
} as const;
