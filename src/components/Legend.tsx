export function Legend() {
  return (
    <div className="legend">
      <span><i className="dot" /> Обычный</span>
      <span><i className="dot dot-compare" /> Сравниваем</span>
      <span><i className="dot dot-swap" /> Меняем местами</span>
      <span><i className="dot dot-sorted" /> На своём месте</span>
      <span className="legend-keys">Пробел — старт/пауза · ← → — шаги · R — сброс</span>
    </div>
  )
}
