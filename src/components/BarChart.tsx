import type { SortStep } from '../algorithms/types'

interface Props {
  step: SortStep
  maxValue: number
}

function barState(step: SortStep, i: number): string {
  if (step.active.includes(i)) {
    if (step.kind === 'swap') return 'bar-swap'
    if (step.kind === 'mark-sorted') return 'bar-sorted bar-pop'
    return 'bar-compare'
  }
  if (step.sorted.includes(i)) return 'bar-sorted'
  return ''
}

export function BarChart({ step, maxValue }: Props) {
  const showValues = step.array.length <= 30

  return (
    <div className="chart" role="img" aria-label="Массив в виде столбиков">
      <div className="chart-grid" aria-hidden />
      <div className="bars">
        {step.array.map((value, i) => (
          <div key={i} className="bar-slot">
            <div
              className={`bar ${barState(step, i)}`}
              style={{ height: `${(value / maxValue) * 100}%` }}
            >
              {showValues && <span className="bar-value">{value}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
