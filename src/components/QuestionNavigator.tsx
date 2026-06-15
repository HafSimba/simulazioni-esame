import type { AnswerState, Exam } from '../types/exam'

interface QuestionNavigatorProps {
  exam: Exam
  answers: readonly (AnswerState | null)[]
  currentIndex: number
  onNavigate: (questionIndex: number) => void
  onFinish: () => void
  onHome: () => void
}

export function QuestionNavigator({
  exam,
  answers,
  currentIndex,
  onNavigate,
  onFinish,
  onHome,
}: QuestionNavigatorProps) {
  return (
    <aside className="sidebar" aria-label="Panoramica della prova">
      <h3>Panoramica</h3>
      <div className="sidebar-copy">
        Viola: scelta da confermare
        <br />
        Verde: corretta · Rosso: errata
        <br />
        Neutro: risposta omessa, 0 punti.
        <br />
        Alla consegna, anche le scelte non confermate valgono 0.
      </div>
      <nav className="question-nav" aria-label="Navigazione tra i quesiti">
        {exam.questions.map((question, index) => {
          const answer = answers[index]
          const status = answer
            ? answer.confirmed
              ? answer.letter === question.correct
                ? 'correct'
                : 'wrong'
              : 'pending'
            : ''
          return (
            <button
              type="button"
              className={`nav-dot ${status} ${index === currentIndex ? 'current' : ''}`}
              key={question.number}
              aria-label={`Vai al quesito ${question.number}`}
              aria-current={index === currentIndex ? 'step' : undefined}
              onClick={() => onNavigate(index)}
            >
              {question.number}
            </button>
          )
        })}
      </nav>
      <button className="finish-btn" type="button" onClick={onFinish}>
        Concludi il test
      </button>
      <button className="ghost-btn home-btn" type="button" onClick={onHome}>
        Torna ai test
      </button>
    </aside>
  )
}
