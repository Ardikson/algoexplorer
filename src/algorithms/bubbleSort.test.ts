import { describe, expect, it } from 'vitest'
import { isSorted, randomArray, sameElements } from '../utils/array'
import { bubbleSort } from './bubbleSort'

const finalArray = (input: number[]) => {
  const steps = bubbleSort(input)
  return steps[steps.length - 1].array
}

describe('bubbleSort', () => {
  it('сортирует обычный массив', () => {
    expect(finalArray([5, 1, 4, 2, 8])).toEqual([1, 2, 4, 5, 8])
  })

  it('работает с пустым массивом и одним элементом', () => {
    expect(finalArray([])).toEqual([])
    expect(finalArray([42])).toEqual([42])
  })

  it('не ломает повторяющиеся значения', () => {
    expect(finalArray([3, 1, 3, 2, 1])).toEqual([1, 1, 2, 3, 3])
  })

  it('не меняет входной массив', () => {
    const input = [3, 2, 1]
    bubbleSort(input)
    expect(input).toEqual([3, 2, 1])
  })

  it('на уже отсортированном массиве делает один проход без перестановок', () => {
    const steps = bubbleSort([1, 2, 3, 4, 5])
    const last = steps[steps.length - 1]
    expect(last.comparisons).toBe(4)
    expect(last.swaps).toBe(0)
    expect(steps.some((s) => s.kind === 'early-exit')).toBe(true)
  })

  it('на обратном массиве делает максимум перестановок', () => {
    const n = 6
    const input = Array.from({ length: n }, (_, i) => n - i)
    const last = bubbleSort(input).at(-1)!
    expect(last.swaps).toBe((n * (n - 1)) / 2)
    expect(last.comparisons).toBe((n * (n - 1)) / 2)
  })

  it('счётчики никогда не уменьшаются', () => {
    const steps = bubbleSort(randomArray(20))
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].comparisons).toBeGreaterThanOrEqual(steps[i - 1].comparisons)
      expect(steps[i].swaps).toBeGreaterThanOrEqual(steps[i - 1].swaps)
    }
  })

  it('совпадает со встроенной сортировкой на случайных данных', () => {
    for (let run = 0; run < 200; run++) {
      const input = randomArray(1 + Math.floor(Math.random() * 40))
      const result = finalArray(input)
      expect(isSorted(result)).toBe(true)
      expect(sameElements(result, input)).toBe(true)
      expect(result).toEqual([...input].sort((a, b) => a - b))
    }
  })
})
