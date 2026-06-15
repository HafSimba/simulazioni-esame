import type { ReactNode } from 'react'
import type { AnswerOption, AnswerState, ExamQuestion } from '../types/exam'

interface AnswerOptionCardProps {
  question: ExamQuestion
  option: AnswerOption
  answer: AnswerState | null
  onSelect: (letter: AnswerOption['letter']) => void
}

export function AnswerOptionCard({
  question,
  option,
  answer,
  onSelect,
}: AnswerOptionCardProps) {
  const isConfirmed = Boolean(answer?.confirmed)
  const isSelected = answer?.letter === option.letter
  const isCorrectOption = option.letter === question.correct
  const classNames = ['option']

  if (isSelected && !isConfirmed) classNames.push('selected')
  if (isConfirmed && isCorrectOption) classNames.push('correct')
  else if (isConfirmed && isSelected) classNames.push('wrong')

  let feedback: ReactNode = null
  if (isConfirmed && isCorrectOption) {
    feedback = (
      <span className="feedback">
        <span className="feedback-icon">✓</span>
        <span>
          <span className="feedback-title">Risposta corretta</span>
          <span className="feedback-copy">{question.explanation}</span>
        </span>
      </span>
    )
  } else if (isConfirmed && isSelected) {
    const correctOption = question.options.find(
      (candidate) => candidate.letter === question.correct,
    )
    feedback = (
      <span className="feedback">
        <span className="feedback-icon">×</span>
        <span>
          <span className="feedback-title">Non è corretto</span>
          <span className="feedback-copy">
            L&apos;opzione “{option.text}” è errata. {question.explanation} La risposta
            corretta è quindi {correctOption?.letter}: “{correctOption?.text}”.
          </span>
        </span>
      </span>
    )
  }

  return (
    <button
      type="button"
      className={classNames.join(' ')}
      disabled={isConfirmed}
      aria-pressed={isSelected}
      aria-label={`Risposta ${option.letter}: ${option.text}`}
      onClick={() => onSelect(option.letter)}
    >
      <span className="option-row">
        <span className="option-letter">{option.letter}.</span>
        <span className="option-text">{option.text}</span>
      </span>
      {feedback}
    </button>
  )
}
