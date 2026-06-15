import { useEffect, useReducer, useState } from 'react'
import './App.css'
import { AppHeader } from './components/AppHeader'
import { ExamCatalog } from './components/ExamCatalog'
import { ExamScreen } from './components/ExamScreen'
import { ResultScreen } from './components/ResultScreen'
import { EXAMS } from './data/exams'
import { examReducer } from './state/examReducer'
import { loadSession, persistSession } from './storage/examSession'

export function App() {
  const [state, dispatch] = useReducer(examReducer, undefined, loadSession)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    persistSession(state)
  }, [state])

  const exam =
    state.phase === 'home' ? undefined : EXAMS.find((candidate) => candidate.id === state.examId)

  useEffect(() => {
    if (state.phase !== 'home' && !exam) {
      dispatch({ type: 'go_home' })
    }
  }, [exam, state.phase])

  if (!exam && state.phase !== 'home') {
    return null
  }

  return (
    <div className="shell">
      <AppHeader />

      {state.phase === 'home' && (
        <ExamCatalog
          exams={EXAMS}
          onStart={(examId) => {
            dispatch({ type: 'start_exam', examId })
            setAnnouncement('Prova avviata.')
          }}
        />
      )}

      {state.phase === 'exam' && exam && (
        <ExamScreen
          exam={exam}
          questionIndex={state.questionIndex}
          answers={state.answers}
          onSelect={(letter) => {
            dispatch({ type: 'select_answer', letter })
            setAnnouncement(`Risposta ${letter} selezionata. Confermala oppure modificala.`)
          }}
          onConfirm={(confirmed) => {
            dispatch({ type: 'set_confirmation', confirmed })
            setAnnouncement(
              confirmed
                ? 'Risposta confermata. È ora visibile la spiegazione.'
                : 'Conferma rimossa. Puoi modificare la risposta.',
            )
          }}
          onOmit={() => {
            dispatch({ type: 'omit_answer' })
            setAnnouncement('Risposta lasciata in bianco: vale zero punti.')
          }}
          onNavigate={(questionIndex) =>
            dispatch({ type: 'go_to_question', questionIndex })
          }
          onFinish={() => dispatch({ type: 'finish_exam' })}
          onHome={() => dispatch({ type: 'go_home' })}
        />
      )}

      {state.phase === 'result' && exam && (
        <ResultScreen
          exam={exam}
          answers={state.answers}
          onRetry={() => dispatch({ type: 'retry_exam' })}
          onReview={() => dispatch({ type: 'review_exam' })}
          onHome={() => dispatch({ type: 'go_home' })}
        />
      )}

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </div>
  )
}
