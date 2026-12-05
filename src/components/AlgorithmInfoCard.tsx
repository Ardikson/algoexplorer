import type { AlgorithmInfo } from '../algorithms/types'

export function AlgorithmInfoCard({ info }: { info: AlgorithmInfo }) {
  const { best, average, worst, memory } = info.complexity

  return (
    <div className="card">
      <div className="card-title">About</div>
      <p className="muted">{info.description}</p>
      <div className="complexity">
        <div><span>Best</span><b>{best}</b></div>
        <div><span>Average</span><b>{average}</b></div>
        <div><span>Worst</span><b>{worst}</b></div>
        <div><span>Memory</span><b>{memory}</b></div>
      </div>
    </div>
  )
}
