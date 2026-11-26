// React Hook for Spaced Repetition
// Encapsulates state management and persistence

import { useState, useCallback } from "react";
import type {
  QuestionId,
  QualityRating,
  SRState,
  AttemptRecord,
} from "../types/spaced-repetition";
import {
  loadSRStates,
  saveSRStates,
  loadAttemptHistory,
  saveAttemptHistory,
  calculateNextState,
  createInitialState,
  isDue,
  getDueCount,
  generateQuestionId,
} from "../lib/spaced-repetition";

export interface UseSpacedRepetitionReturn {
  // State
  srStates: Map<QuestionId, SRState>;
  attemptHistory: AttemptRecord[];

  // Actions
  recordAttempt: (
    questionId: QuestionId,
    quality: QualityRating,
    responseTimeMs?: number,
  ) => void;
  getState: (questionId: QuestionId) => SRState | undefined;
  isDue: (questionId: QuestionId) => boolean;
  getDueCount: (questionIds: QuestionId[]) => number;

  // Utilities
  generateQuestionId: (year: number, num: number) => QuestionId;
}

/**
 * Custom hook for spaced repetition functionality
 * Provides SM-2 algorithm integration with localStorage persistence
 */
export function useSpacedRepetition(): UseSpacedRepetitionReturn {
  // Initialize state from localStorage
  const [srStates, setSrStates] = useState<Map<QuestionId, SRState>>(() =>
    loadSRStates(),
  );
  const [attemptHistory, setAttemptHistory] = useState<AttemptRecord[]>(() =>
    loadAttemptHistory(),
  );

  // Record an attempt and update SR state
  const recordAttempt = useCallback(
    (
      questionId: QuestionId,
      quality: QualityRating,
      responseTimeMs?: number,
    ) => {
      // Get current state or create initial
      const currentState =
        srStates.get(questionId) ?? createInitialState(questionId);

      // Calculate next state using SM-2 algorithm
      const newState = calculateNextState(currentState, quality);
      // Ensure questionId is set (calculateNextState uses placeholder)
      newState.questionId = questionId;

      // Update states map
      const newStates = new Map(srStates);
      newStates.set(questionId, newState);
      setSrStates(newStates);
      saveSRStates(newStates);

      // Record attempt in history
      const attempt: AttemptRecord = {
        questionId,
        timestamp: new Date().toISOString(),
        quality,
        responseTimeMs,
        isCorrect: quality >= 3,
      };
      const newHistory = [...attemptHistory, attempt];
      setAttemptHistory(newHistory);
      saveAttemptHistory(newHistory);
    },
    [srStates, attemptHistory],
  );

  // Get SR state for a question
  const getState = useCallback(
    (questionId: QuestionId): SRState | undefined => {
      return srStates.get(questionId);
    },
    [srStates],
  );

  // Check if a question is due for review
  const checkIsDue = useCallback(
    (questionId: QuestionId): boolean => {
      const state = srStates.get(questionId);
      return state ? isDue(state) : true; // New questions are due
    },
    [srStates],
  );

  // Get count of due questions from a list
  const getDueCountCallback = useCallback(
    (questionIds: QuestionId[]): number => {
      return getDueCount(questionIds, srStates);
    },
    [srStates],
  );

  // Memoize the generateQuestionId function
  const generateQuestionIdCallback = useCallback(
    (year: number, num: number): QuestionId => {
      return generateQuestionId(year, num);
    },
    [],
  );

  return {
    srStates,
    attemptHistory,
    recordAttempt,
    getState,
    isDue: checkIsDue,
    getDueCount: getDueCountCallback,
    generateQuestionId: generateQuestionIdCallback,
  };
}
