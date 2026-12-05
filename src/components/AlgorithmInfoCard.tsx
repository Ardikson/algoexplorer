import type { AlgorithmInfo } from '../algorithms/types'

export function AlgorithmInfoCard({ info }: { info: AlgorithmInfo }) {
  const { best, average, worst, memory } = info.complexity

  return (
    <div className="card">
      <div className="card-title">Об алгоритме</div>
      <p className="muted">{info.description}</p>
      <div className="complexity">
        <div><span>Лучший</span><b>{best}</b></div>
        <div><span>Средний</span><b>{average}</b></div>
        <div><span>Худший</span><b>{worst}</b></div>
        <div><span>Память</span><b>{memory}</b></div>
      </div>
    </div>
  )
}
