import { upcoming } from '../algorithms'

interface Props {
  algorithmName: string
}

export function Header({ algorithmName }: Props) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-logo" aria-hidden>
          <span style={{ height: '40%' }} />
          <span style={{ height: '65%' }} />
          <span style={{ height: '85%' }} />
          <span style={{ height: '100%' }} />
        </div>
        <div>
          <h1>AlgoExplorer</h1>
          <p>Watch how an algorithm works, step by step</p>
        </div>
      </div>

      <nav className="tabs" aria-label="Algorithms">
        <button className="tab tab-active">{algorithmName}</button>
        {upcoming.map((name) => (
          <button key={name} className="tab" disabled title="Coming soon">
            {name}
            <span className="soon">soon</span>
          </button>
        ))}
      </nav>
    </header>
  )
}
