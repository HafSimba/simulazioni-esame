import type { AnswerState, Exam, ExamQuestion } from '../types/exam'

export interface ExamStats {
  score: number
  correct: number
  wrong: number
  omitted: number
  confirmed: number
}

export function isCorrectAnswer(
  question: ExamQuestion,
  answer: AnswerState | null,
): boolean {
  return Boolean(answer?.confirmed && answer.letter === question.correct)
}

export function getExamStats(
  exam: Exam,
  answers: readonly (AnswerState | null)[],
): ExamStats {
  let correct = 0
  let wrong = 0

  exam.questions.forEach((question, index) => {
    const answer = answers[index]
    if (!answer?.confirmed) return
    if (answer.letter === question.correct) correct += 1
    else wrong += 1
  })

  return {
    correct,
    wrong,
    omitted: exam.questions.length - correct - wrong,
    confirmed: correct + wrong,
    score: correct - wrong * 0.5,
  }
}

export function formatScore(score: number): string {
  return Number.isInteger(score) ? String(score) : score.toFixed(1).replace('.', ',')
}
