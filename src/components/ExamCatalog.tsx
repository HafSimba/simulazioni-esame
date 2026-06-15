import { useEffect, useRef } from 'react'
import type { Exam } from '../types/exam'
import { getExamLetter, getExamTitle } from '../utils/examLabels'

interface ExamCatalogProps {
  exams: readonly Exam[]
  onStart: (examId: string) => void
}

export function ExamCatalog({ exams, onStart }: ExamCatalogProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main>
      <section className="hero">
        <h1 ref={headingRef} tabIndex={-1}>
          Simulazioni Fullstack Developer
        </h1>
        <p>
          Scegli una prova, seleziona la risposta e confermala con la casella dedicata.
          Prima della consegna puoi togliere la spunta e modificare ogni scelta.
        </p>
        <div className="rules" aria-label="Regole del punteggio">
          <span className="rule">+1 risposta corretta</span>
          <span className="rule">0 risposta omessa</span>
          <span className="rule">−0,5 risposta errata</span>
          <span className="rule">Superato da 18 punti</span>
        </div>
      </section>

      <section className="test-grid" aria-label="Test disponibili">
        {exams.map((exam, index) => (
          <article
            className={`test-card ${index % 2 ? 'glow-green' : 'glow-purple'}`}
            key={exam.id}
          >
            <div className="card-index">Prova {getExamLetter(exam.number)}</div>
            <h2>{getExamTitle(exam.number)}</h2>
            <div className="card-meta">
              {exam.questions.length} quesiti · soglia {exam.passScore} punti
            </div>
            <button className="start-btn" type="button" onClick={() => onStart(exam.id)}>
              Inizia la prova
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}
