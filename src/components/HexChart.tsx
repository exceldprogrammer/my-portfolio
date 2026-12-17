import type { Stat } from '../data/profile'

interface Props {
  stats: Stat[]
  max?: number
  radius?: number
}

const point = (i: number, n: number, r: number) => {
  const a = (Math.PI * 2 * i) / n - Math.PI / 2
  return [Math.cos(a) * r, Math.sin(a) * r] as const
}
const ring = (n: number, r: number) =>
  Array.from({ length: n }, (_, i) => point(i, n, r).join(',')).join(' ')

/** Ability chart. Works for any number of stats, not just six. */
export function HexChart({ stats, max = 5, radius = 110 }: Props) {
  const n = stats.length
  const shape = stats.map((s, i) => point(i, n, (s.value / max) * radius).join(',')).join(' ')
  const label = `Ability chart: ${stats.map((s) => `${s.label} ${s.value}`).join(', ')}, out of ${max}`
  const pad = 70

  return (
    <svg
      className="hexchart"
      role="img"
      aria-label={label}
      viewBox={`${-radius - pad} ${-radius - 40} ${(radius + pad) * 2} ${(radius + 40) * 2}`}
    >
      {[1, 0.6, 0.2].map((f) => (
        <polygon key={f} points={ring(n, radius * f)} className="hexchart__ring" />
      ))}
      {stats.map((_, i) => {
        const [x, y] = point(i, n, radius)
        return <line key={i} x1={0} y1={0} x2={x} y2={y} className="hexchart__spoke" />
      })}
      <polygon points={shape} className="hexchart__shape" />
      {stats.map((s, i) => {
        const [x, y] = point(i, n, radius + 22)
        return (
          <text key={s.label} x={x} y={y + 4} className="hexchart__label" textAnchor="middle">
            {s.label.toUpperCase()}
          </text>
        )
      })}
    </svg>
  )
}
