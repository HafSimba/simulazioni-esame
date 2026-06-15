import { EXAMS } from '../data/exams'
import type { AnswerLetter, AnswerState, AppState } from '../types/exam'

const STORAGE_KEY = 'exam-lab/session/v1'
const LETTERS: readonly AnswerLetter[] = ['A', 'B', 'C']

function isAnswerState(value: unknown): value is AnswerState | null {
  if (value === null) return true
  if (!value || typeof value !== 'object') return false
  const answer = value as Record<string, unknown>
  return LETTERS.includes(answer.letter as AnswerLetter) && typeof answer.confirmed === 'boolean'
}

function isStoredState(value: unknown): value is Exclude<AppState, { phase: 'home' }> {
  if (!value || typeof value !== 'object') return false
  const state = value as Record<string, unknown>
  if (state.phase !== 'exam' && state.phase !== 'result') return false
  if (typeof state.examId !== 'string' || typeof state.questionIndex !== 'number') return false
  if (!Array.isArray(state.answers) || !state.answers.every(isAnswerState)) return false

  const exam = EXAMS.find((candidate) => candidate.id === state.examId)
  return Boolean(
    exam &&
      state.answers.length === exam.questions.length &&
      Number.isInteger(state.questionIndex) &&
      state.questionIndex >= 0 &&
      state.questionIndex < exam.questions.length,
  )
}

export function loadSession(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return { phase: 'home' }
    const parsed: unknown = JSON.parse(stored)
    if (isStoredState(parsed)) return parsed
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage may be unavailable; the application remains usable in memory.
    }
  }
  return { phase: 'home' }
}

export function persistSession(state: AppState): void {
  try {
    if (state.phase === 'home') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage failures must not interrupt an exam session.
  }
}
