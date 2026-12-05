export type StepKind =
  | 'start'
  | 'compare'
  | 'swap'
  | 'keep'
  | 'mark-sorted'
  | 'early-exit'
  | 'done'

// One animation "frame". The algorithm computes all frames up front,
// and the player just shows them one by one.
export interface SortStep {
  kind: StepKind
  array: number[]
  active: number[]
  sorted: number[]
  comparisons: number
  swaps: number
  message: string
  // pseudocode line to highlight (-1 = none)
  line: number
}

export interface AlgorithmInfo {
  id: string
  name: string
  description: string
  complexity: { best: string; average: string; worst: string; memory: string }
  pseudocode: string[]
  run: (input: number[]) => SortStep[]
}
