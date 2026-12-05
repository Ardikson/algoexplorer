import './App.css'
import { useEffect, useMemo, useState } from 'react'
import { algorithms } from './algorithms'
import { AlgorithmInfoCard } from './components/AlgorithmInfoCard'
import { BarChart } from './components/BarChart'
import { Controls } from './components/Controls'
import { Header } from './components/Header'
import { Legend } from './components/Legend'
import { Pseudocode } from './components/Pseudocode'
import { Stats } from './components/Stats'
import { StepExplanation } from './components/StepExplanation'
import { usePlayer } from './hooks/usePlayer'
import { isSorted, randomArray, sameElements } from './utils/array'

const MAX_VALUE = 100
const DEFAULT_SIZE = 16

export default function App() {
  const algorithm = algorithms[0]

  const [size, setSize] = useState(DEFAULT_SIZE)
  const [input, setInput] = useState(() => randomArray(DEFAULT_SIZE))
  const [speed, setSpeed] = useState(5)

  // Все шаги считаются один раз при смене массива.
  // Анимация дальше только переключает индекс текущего шага.
  const steps = useMemo(() => algorithm.run(input), [algorithm, input])
  const player = usePlayer(steps.length, speed)
  const step = steps[player.index]

  const verified = useMemo(() => {
    if (!player.finished) return null
    const result = steps[steps.length - 1].array
    return isSorted(result) && sameElements(result, input)
  }, [player.finished, steps, input])

  const shuffle = (newSize = size) => {
    player.reset()
    setInput(randomArray(newSize))
  }

  const changeSize = (value: number) => {
    setSize(value)
    shuffle(value)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        if (player.playing) player.pause()
        else player.play()
      } else if (e.key === 'ArrowRight') player.stepForward()
      else if (e.key === 'ArrowLeft') player.stepBack()
      else if (e.key.toLowerCase() === 'r' || e.key.toLowerCase() === 'к') player.reset()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [player])

  return (
    <div className="app">
      <Header algorithmName={algorithm.name} />

      <main className="layout">
        <section className="stage">
          <div className="card visualizer">
            <BarChart step={step} maxValue={MAX_VALUE} />
            <Legend />
          </div>
          <div className="card">
            <Controls
              playing={player.playing}
              finished={player.finished}
              atStart={player.index === 0}
              speed={speed}
              size={size}
              onPlay={player.play}
              onPause={player.pause}
              onReset={player.reset}
              onStepBack={player.stepBack}
              onStepForward={player.stepForward}
              onShuffle={() => shuffle()}
              onSpeedChange={setSpeed}
              onSizeChange={changeSize}
            />
          </div>
        </section>

        <aside className="sidebar">
          <Stats
            comparisons={step.comparisons}
            swaps={step.swaps}
            step={player.index}
            total={steps.length}
          />
          <StepExplanation step={step} verified={verified} />
          <Pseudocode lines={algorithm.pseudocode} active={step.line} />
          <AlgorithmInfoCard info={algorithm} />
        </aside>
      </main>

      <footer className="footer">
        AlgoExplorer · React + TypeScript + Vite
      </footer>
    </div>
  )
}
