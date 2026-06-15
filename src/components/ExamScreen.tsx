import { useEffect, useRef } from 'react'
import { getExamStats, formatScore } from '../state/examSelectors'
import type { AnswerLetter, AnswerState, Exam } from '../types/exam'
import { getExamLetter, getExamTitle } from '../utils/examLabels'
import { AnswerControls } from './AnswerControls'
import { AnswerOptionCard } from './AnswerOptionCard'
import { QuestionNavigator } from './QuestionNavigator'

interface ExamScreenProps {
  exam: Exam
  questionIndex: number
  answers: readonly (AnswerState | null)[]
  onSelect: (letter: AnswerLetter) => void
  onConfirm: (confirmed: boolean) => void
  onOmit: () => void
  onNavigate: (questionIndex: number) => void
  onFinish: () => void
  onHome: () => void
}

export function ExamScreen({
  exam,
  questionIndex,
  answers,
  onSelect,
  onConfirm,
  onOmit,
  onNavigate,
  onFinish,
  onHome,
}: ExamScreenProps) {
  const questionHeadingRef = useRef<HTMLHeadingElement>(null)
  const question = exam.questions[questionIndex]
  const answer = answers[questionIndex]
  const stats = getExamStats(exam, answers)
  const progress = (stats.confirmed / exam.questions.length) * 100

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    questionHeadingRef.current?.focus({ preventScroll: true })
  }, [questionIndex])

  return (
    <main>
      <div className="exam-layout">
        <section className="exam-main">
          <div className="exam-head">
            <div className="exam-head-row">
              <h1 className="exam-title">
                Prova {getExamLetter(exam.number)} · {getExamTitle(exam.number)}
              </h1>
              <span className="score-chip">Punteggio attuale: {formatScore(stats.score)}</span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label={`${stats.confirmed} risposte su ${exam.questions.length}`}
              aria-valuemin={0}
              aria-valuemax={exam.questions.length}
              aria-valuenow={stats.confirmed}
            >
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="question-wrap">
            <div className="question-kicker">
              Quesito {question.number} di {exam.questions.length}
            </div>
            <h2 ref={questionHeadingRef} className="question-title" tabIndex={-1}>
              {question.text}
            </h2>
            <div className="options">
              {question.options.map((option) => (
                <AnswerOptionCard
                  key={option.letter}
                  question={question}
                  option={option}
                  answer={answer}
                  onSelect={onSelect}
                />
              ))}
            </div>
            <AnswerControls answer={answer} onConfirm={onConfirm} onOmit={onOmit} />
            <div className="question-actions">
              <button
                className="secondary-btn"
                type="button"
                disabled={questionIndex === 0}
                onClick={() => onNavigate(questionIndex - 1)}
              >
                ← Precedente
              </button>
              <button
                className="primary-btn"
                type="button"
                onClick={() =>
                  questionIndex === exam.questions.length - 1
                    ? onFinish()
                    : onNavigate(questionIndex + 1)
                }
              >
                {questionIndex === exam.questions.length - 1
                  ? 'Vai al riepilogo'
                  : 'Successiva →'}
              </button>
            </div>
          </div>
        </section>

        <QuestionNavigator
          exam={exam}
          answers={answers}
          currentIndex={questionIndex}
          onNavigate={onNavigate}
          onFinish={onFinish}
          onHome={onHome}
        />
      </div>
    </main>
  )
}
