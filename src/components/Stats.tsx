interface Props {
  comparisons: number
  swaps: number
  step: number
  total: number
}

export function Stats({ comparisons, swaps, step, total }: Props) {
  const progress = total > 1 ? (step / (total - 1)) * 100 : 0

  return (
    <div className="card stats">
      <div className="stat">
        <span className="stat-label">Сравнения</span>
        <span className="stat-value stat-compare">{comparisons}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Перестановки</span>
        <span className="stat-value stat-swap">{swaps}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Шаг</span>
        <span className="stat-value">
          {step}
          <small> / {total - 1}</small>
        </span>
      </div>
      <div className="progress" aria-hidden>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
