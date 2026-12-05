# AlgoExplorer

A sorting algorithm visualizer. The array is drawn as bars, and you can watch the algorithm work step by step: what is being compared, what gets swapped, and why.

**Live demo:** https://ardikson.github.io/algo-explorer/

![AlgoExplorer](docs/screenshot.png)

## Features

- array of numbers shown as vertical bars
- sorting animation with **Start**, **Pause**, **Reset** and step back / forward
- adjustable speed and array size
- highlighting for compared elements, swaps and the already sorted part
- comparison and swap counters
- a short explanation of the current action plus the matching pseudocode line
- automatic result check when sorting is finished
- keyboard shortcuts: `Space` — play/pause, `←` `→` — step, `R` — reset

Right now only **bubble sort** is implemented. Insertion sort and merge sort are next.

## Tech stack

React · TypeScript · Vite · plain CSS (no UI libraries) · Vitest

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # algorithm tests
npm run build    # production build in dist/
```

## How it works

```
src/
├── algorithms/
│   ├── types.ts            # SortStep type and algorithm description
│   ├── bubbleSort.ts       # the algorithm itself -> list of steps
│   ├── bubbleSort.test.ts  # correctness tests
│   └── index.ts            # list of available algorithms
├── hooks/
│   └── usePlayer.ts        # playback: play / pause / reset / speed
├── components/             # bars, buttons, counters, pseudocode
├── utils/array.ts          # array generation and checks
└── App.tsx
```

**Computation is separated from animation.** `bubbleSort(input)` knows nothing about React or timers. It sorts a copy of the array and, for every action (compare, swap, element placed), saves a snapshot: the array state, active indices, counters and an explanation. The result is an array of steps, `SortStep[]`.

**The animation is just an index.** The `usePlayer` hook stores the current step number and a `playing` flag. While playing, a `setTimeout` increases the index by one every N milliseconds, and the components render `steps[index]`.

- **Pause** sets `playing` to `false`; the timer is cleared in the effect cleanup.
- **Speed** changes the `setTimeout` delay; the scale is non-linear (`900 / 1.6^(speed-1)` ms).
- **Reset** moves the index back to 0, because step 0 is the original array.
- **Step back** comes for free, since every snapshot is already computed.

**Checking correctness.** The tests in `bubbleSort.test.ts` compare the result with the built-in sort on 200 random arrays, cover edge cases (empty array, single element, duplicates, already sorted and reversed input) and check the worst-case swap count `n(n−1)/2`. The UI also verifies at the end that the array is ordered and contains the same elements as the input.

## Adding a new algorithm

1. Create `src/algorithms/insertionSort.ts` that returns `SortStep[]`.
2. Describe it with an `AlgorithmInfo` object (name, complexity, pseudocode).
3. Add it to the `algorithms` list in `src/algorithms/index.ts`.

## License

MIT
