import type { OperationHistoryEntry } from '../utils/calculatorEngine'

type HistoryProps = {
  entries: OperationHistoryEntry[]
  onSelect: (entryId: number) => void
}

const formatOperation = (entry: OperationHistoryEntry) => (
  `${entry.firstOperand} ${entry.operator} ${entry.secondOperand} = ${entry.result}`
)

export const History = ({ entries, onSelect }: HistoryProps) => (
  <aside className="calculator-history" aria-label="Historial de operaciones">
    <div className="calculator-history__header">
      <h2>Historial</h2>
      <span>{entries.length}</span>
    </div>

    {entries.length === 0 ? (
      <p className="calculator-history__empty">Sin operaciones</p>
    ) : (
      <ol className="calculator-history__list">
        {entries.map((entry) => (
          <li key={entry.id}>
            <button
              className="calculator-history__item"
              type="button"
              aria-label={`Cargar operacion ${formatOperation(entry)}`}
              onClick={() => onSelect(entry.id)}
            >
              <span>{entry.firstOperand} {entry.operator} {entry.secondOperand}</span>
              <strong>= {entry.result}</strong>
            </button>
          </li>
        ))}
      </ol>
    )}
  </aside>
)
