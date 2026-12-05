import type { AlgorithmInfo, SortStep, StepKind } from './types'

export function bubbleSort(input: number[]): SortStep[] {
  const arr = [...input]
  const n = arr.length
  const steps: SortStep[] = []
  const sorted = new Set<number>()
  let comparisons = 0
  let swaps = 0

  const record = (kind: StepKind, active: number[], message: string, line: number) => {
    steps.push({
      kind,
      array: [...arr],
      active,
      sorted: [...sorted],
      comparisons,
      swaps,
      message,
      line,
    })
  }

  record('start', [], 'Initial array. Press Start to begin sorting.', -1)

  for (let i = 0; i < n - 1; i++) {
    let swapped = false

    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++
      record('compare', [j, j + 1], `Comparing ${arr[j]} and ${arr[j + 1]}.`, 2)

      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        swaps++
        swapped = true
        record(
          'swap',
          [j, j + 1],
          `${arr[j + 1]} is greater than ${arr[j]}, so we swap them.`,
          3,
        )
      } else {
        record(
          'keep',
          [j, j + 1],
          `${arr[j]} ≤ ${arr[j + 1]} — already in order, moving on.`,
          1,
        )
      }
    }

    const last = n - 1 - i
    sorted.add(last)
    record(
      'mark-sorted',
      [last],
      `Pass ${i + 1} finished: ${arr[last]} bubbled up to its final position.`,
      4,
    )

    if (!swapped) {
      for (let k = 0; k < last; k++) sorted.add(k)
      record(
        'early-exit',
        [],
        'No swaps during the whole pass — the array is already sorted.',
        5,
      )
      break
    }
  }

  for (let k = 0; k < n; k++) sorted.add(k)
  record('done', [], `Done! ${comparisons} comparisons and ${swaps} swaps.`, -1)

  return steps
}

export const bubbleSortInfo: AlgorithmInfo = {
  id: 'bubble',
  name: 'Bubble sort',
  description:
    'Walk through the array and compare neighbouring elements. If the left one is bigger, swap them. After each pass the largest remaining element "bubbles up" to the end.',
  complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', memory: 'O(1)' },
  pseudocode: [
    'for i = 0 … n − 2',
    '  for j = 0 … n − 2 − i',
    '    if a[j] > a[j + 1]',
    '      swap(a[j], a[j + 1])',
    '  a[n − 1 − i] is in place',
    '  if no swaps: break',
  ],
  run: bubbleSort,
}
