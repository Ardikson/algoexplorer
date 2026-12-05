interface Props {
  lines: string[]
  active: number
}

export function Pseudocode({ lines, active }: Props) {
  return (
    <div className="card">
      <div className="card-title">Pseudocode</div>
      <pre className="code">
        {lines.map((line, i) => (
          <div key={i} className={`code-line ${i === active ? 'code-line-active' : ''}`}>
            <span className="code-num">{i + 1}</span>
            {line}
          </div>
        ))}
      </pre>
    </div>
  )
}
