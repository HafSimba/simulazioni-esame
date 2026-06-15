import { useEffect, useRef } from 'react'
import { formatScore, getExamStats } from '../state/examSelectors'
import type { AnswerState, Exam } from '../types/exam'

interface ResultScreenProps {
  exam: Exam
  answers: readonly (AnswerState | null)[]
  onRetry: () => void
  onReview: () => void
  onHome: () => void
}

export function ResultScreen({
  exam,
  answers,
  onRetry,
  onReview,
  onHome,
}: ResultScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const stats = getExamStats(exam, answers)
  const passed = stats.score >= exam.passScore

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main>
      <section className="result-card">
        <div className={`result-icon ${passed ? 'pass' : 'fail'}`} aria-hidden="true">
          {passed ? '✓' : '×'}
        </div>
        <h2 ref={headingRef} tabIndex={-1}>
          {passed ? 'Test superato' : 'Test non superato'}
        </h2>
        <p className="result-lead">
          {passed
            ? 'Hai raggiunto la soglia richiesta. Ottimo lavoro.'
            : `Servono almeno ${exam.passScore} punti. Ripassa le spiegazioni e riprova.`}
        </p>
        <div className="result-score">
          {formatScore(stats.score)} <small>punti su {exam.questions.length}</small>
        </div>
        <div className="stats">
          <div className="stat">
            <strong className="correct-stat">{stats.correct}</strong>
            <span>Corrette</span>
          </div>
          <div className="stat">
            <strong className="wrong-stat">{stats.wrong}</strong>
            <span>Errate</span>
          </div>
          <div className="stat">
            <strong className="omitted-stat">{stats.omitted}</strong>
            <span>Omesse</span>
          </div>
        </div>
        <div className="result-actions">
          <button className="primary-btn" type="button" onClick={onRetry}>
            Riprova il test
          </button>
          <button className="secondary-btn" type="button" onClick={onReview}>
            Rivedi le risposte
          </button>
          <button className="ghost-btn" type="button" onClick={onHome}>
            Torna ai test
          </button>
        </div>
      </section>
    </main>
  )
}
