export type StepKind =
  | 'start'
  | 'compare'
  | 'swap'
  | 'keep'
  | 'mark-sorted'
  | 'early-exit'
  | 'done'

// Один "кадр" анимации. Алгоритм заранее считает все кадры,
// а плеер просто показывает их по очереди.
export interface SortStep {
  kind: StepKind
  array: number[]
  active: number[]
  sorted: number[]
  comparisons: number
  swaps: number
  message: string
  // строка псевдокода, которую подсвечиваем (-1 = ничего)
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
