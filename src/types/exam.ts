export type AnswerLetter = 'A' | 'B' | 'C'

export interface AnswerOption {
  letter: AnswerLetter
  text: string
}

export interface ExamQuestion {
  number: number
  text: string
  options: readonly AnswerOption[]
  correct: AnswerLetter
  rationale: string
  explanation: string
}

export interface Exam {
  id: string
  number: number
  heading: string
  title: string
  date: string
  passScore: number
  questions: readonly ExamQuestion[]
}

export interface AnswerState {
  letter: AnswerLetter
  confirmed: boolean
}

export type ExamPhase = 'home' | 'exam' | 'result'

export type AppState =
  | { phase: 'home' }
  | {
      phase: 'exam' | 'result'
      examId: string
      questionIndex: number
      answers: readonly (AnswerState | null)[]
    }
