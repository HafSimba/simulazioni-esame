import { EXAMS } from '../data/exams'
import type { AnswerLetter, AppState } from '../types/exam'

export type AppAction =
  | { type: 'start_exam'; examId: string }
  | { type: 'select_answer'; letter: AnswerLetter }
  | { type: 'set_confirmation'; confirmed: boolean }
  | { type: 'omit_answer' }
  | { type: 'go_to_question'; questionIndex: number }
  | { type: 'finish_exam' }
  | { type: 'review_exam' }
  | { type: 'retry_exam' }
  | { type: 'go_home' }

export const HOME_STATE: AppState = { phase: 'home' }

function replaceAnswer(
  state: Extract<AppState, { phase: 'exam' | 'result' }>,
  answer: (typeof state.answers)[number],
): AppState {
  return {
    ...state,
    answers: state.answers.map((current, index) =>
      index === state.questionIndex ? answer : current,
    ),
  }
}

export function examReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'start_exam': {
      const exam = EXAMS.find((candidate) => candidate.id === action.examId)
      if (!exam) return state
      return {
        phase: 'exam',
        examId: exam.id,
        questionIndex: 0,
        answers: Array.from({ length: exam.questions.length }, () => null),
      }
    }
    case 'select_answer': {
      if (state.phase !== 'exam') return state
      const current = state.answers[state.questionIndex]
      if (current?.confirmed) return state
      return replaceAnswer(state, { letter: action.letter, confirmed: false })
    }
    case 'set_confirmation': {
      if (state.phase !== 'exam') return state
      const current = state.answers[state.questionIndex]
      if (!current) return state
      return replaceAnswer(state, { ...current, confirmed: action.confirmed })
    }
    case 'omit_answer':
      return state.phase === 'exam' ? replaceAnswer(state, null) : state
    case 'go_to_question': {
      if (state.phase !== 'exam') return state
      const exam = EXAMS.find((candidate) => candidate.id === state.examId)
      if (!exam || action.questionIndex < 0 || action.questionIndex >= exam.questions.length) {
        return state
      }
      return { ...state, questionIndex: action.questionIndex }
    }
    case 'finish_exam':
      return state.phase === 'exam' ? { ...state, phase: 'result' } : state
    case 'review_exam':
      return state.phase === 'result'
        ? { ...state, phase: 'exam', questionIndex: 0 }
        : state
    case 'retry_exam': {
      if (state.phase === 'home') return state
      const exam = EXAMS.find((candidate) => candidate.id === state.examId)
      if (!exam) return HOME_STATE
      return {
        phase: 'exam',
        examId: exam.id,
        questionIndex: 0,
        answers: Array.from({ length: exam.questions.length }, () => null),
      }
    }
    case 'go_home':
      return HOME_STATE
  }
}
