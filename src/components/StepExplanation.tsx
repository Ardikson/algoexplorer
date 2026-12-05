import type { SortStep } from '../algorithms/types'

const labels: Record<SortStep['kind'], string> = {
  start: 'Ready',
  compare: 'Compare',
  swap: 'Swap',
  keep: 'No swap',
  'mark-sorted': 'Placed',
  'early-exit': 'Early exit',
  done: 'Done',
}

interface Props {
  step: SortStep
  verified: boolean | null
}

export function StepExplanation({ step, verified }: Props) {
  return (
    <div className="card explanation">
      <div className="card-title">
        What's happening
        <span className={`badge badge-${step.kind}`}>{labels[step.kind]}</span>
      </div>
      <p className="explanation-text">
        {step.message}
      </p>
      {verified !== null && (
        <div className={`check ${verified ? 'check-ok' : 'check-fail'}`}>
          {verified
            ? '✓ Check passed: the array is sorted and no elements were lost'
            : '✗ Something went wrong: the result is not sorted'}
        </div>
      )}
    </div>
  )
}
