export function Legend() {
  return (
    <div className="legend">
      <span><i className="dot" /> Default</span>
      <span><i className="dot dot-compare" /> Comparing</span>
      <span><i className="dot dot-swap" /> Swapping</span>
      <span><i className="dot dot-sorted" /> Sorted</span>
      <span className="legend-keys">Space — play/pause · ← → — step · R — reset</span>
    </div>
  )
}
