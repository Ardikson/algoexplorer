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

  record('start', [], 'Исходный массив. Нажми «Start», чтобы начать сортировку.', -1)

  for (let i = 0; i < n - 1; i++) {
    let swapped = false

    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++
      record('compare', [j, j + 1], `Сравниваем ${arr[j]} и ${arr[j + 1]}.`, 2)

      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        swaps++
        swapped = true
        record(
          'swap',
          [j, j + 1],
          `${arr[j + 1]} больше ${arr[j]}, поэтому меняем их местами.`,
          3,
        )
      } else {
        record(
          'keep',
          [j, j + 1],
          `${arr[j]} ≤ ${arr[j + 1]} — порядок правильный, идём дальше.`,
          1,
        )
      }
    }

    const last = n - 1 - i
    sorted.add(last)
    record(
      'mark-sorted',
      [last],
      `Проход ${i + 1} завершён: ${arr[last]} «всплыл» и занял своё место.`,
      4,
    )

    if (!swapped) {
      for (let k = 0; k < last; k++) sorted.add(k)
      record(
        'early-exit',
        [],
        'За весь проход не было ни одной перестановки — значит, массив уже отсортирован.',
        5,
      )
      break
    }
  }

  for (let k = 0; k < n; k++) sorted.add(k)
  record('done', [], `Готово! ${comparisons} сравнений и ${swaps} перестановок.`, -1)

  return steps
}

export const bubbleSortInfo: AlgorithmInfo = {
  id: 'bubble',
  name: 'Bubble sort',
  description:
    'Проходим по массиву и сравниваем соседние элементы. Если левый больше правого — меняем их местами. После каждого прохода самый большой элемент «всплывает» в конец.',
  complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', memory: 'O(1)' },
  pseudocode: [
    'for i = 0 … n − 2',
    '  for j = 0 … n − 2 − i',
    '    if a[j] > a[j + 1]',
    '      swap(a[j], a[j + 1])',
    '  a[n − 1 − i] на своём месте',
    '  if не было обменов: break',
  ],
  run: bubbleSort,
}
