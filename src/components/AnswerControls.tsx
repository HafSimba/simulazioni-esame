import type { AnswerState } from '../types/exam'

interface AnswerControlsProps {
  answer: AnswerState | null
  onConfirm: (confirmed: boolean) => void
  onOmit: () => void
}

export function AnswerControls({ answer, onConfirm, onOmit }: AnswerControlsProps) {
  return (
    <>
      {answer && (
        <div className="confirm-panel">
          <input
            type="checkbox"
            id="confirmAnswer"
            checked={answer.confirmed}
            onChange={(event) => onConfirm(event.currentTarget.checked)}
          />
          <label htmlFor="confirmAnswer">
            Confermo questa risposta
            <span className="confirm-help">
              {answer.confirmed
                ? 'Togli la spunta per modificare la scelta.'
                : 'Puoi ancora cambiare opzione prima di spuntare la casella.'}
            </span>
          </label>
        </div>
      )}
      <div className="answer-tools">
        <button
          className="omit-btn"
          type="button"
          disabled={!answer}
          onClick={onOmit}
        >
          Lascia in bianco · 0 punti
        </button>
      </div>
    </>
  )
}
