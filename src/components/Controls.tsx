interface Props {
  playing: boolean
  finished: boolean
  atStart: boolean
  speed: number
  size: number
  onPlay: () => void
  onPause: () => void
  onReset: () => void
  onStepBack: () => void
  onStepForward: () => void
  onShuffle: () => void
  onSpeedChange: (v: number) => void
  onSizeChange: (v: number) => void
}

export function Controls(props: Props) {
  const { playing, finished, atStart, speed, size } = props

  return (
    <div className="controls">
      <div className="buttons">
        {playing ? (
          <button className="btn btn-primary" onClick={props.onPause}>
            <PauseIcon /> Pause
          </button>
        ) : (
          <button className="btn btn-primary" onClick={props.onPlay}>
            <PlayIcon /> {finished ? 'Заново' : atStart ? 'Start' : 'Дальше'}
          </button>
        )}
        <button className="btn" onClick={props.onReset} disabled={atStart && !playing}>
          <ResetIcon /> Reset
        </button>
        <div className="btn-group">
          <button className="btn btn-icon" onClick={props.onStepBack} disabled={atStart} title="Шаг назад (←)">
            ‹
          </button>
          <button className="btn btn-icon" onClick={props.onStepForward} disabled={finished} title="Шаг вперёд (→)">
            ›
          </button>
        </div>
        <button className="btn btn-ghost" onClick={props.onShuffle} disabled={playing}>
          <ShuffleIcon /> Новый массив
        </button>
      </div>

      <div className="sliders">
        <label className="slider">
          <span>
            Скорость <b>{speed}</b>
          </span>
          <input
            type="range"
            min={1}
            max={10}
            value={speed}
            onChange={(e) => props.onSpeedChange(Number(e.target.value))}
          />
        </label>
        <label className="slider">
          <span>
            Размер массива <b>{size}</b>
          </span>
          <input
            type="range"
            min={5}
            max={60}
            value={size}
            disabled={playing}
            onChange={(e) => props.onSizeChange(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  )
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>
)
const ResetIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" />
  </svg>
)
const ShuffleIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3h5v5" /><path d="M4 20 21 3" /><path d="M21 16v5h-5" /><path d="m15 15 6 6" /><path d="M4 4l5 5" />
  </svg>
)
