import { parseFingering } from '../lib/chordshape'

interface Props {
  name: string
  frets?: string | null
  fingers?: string | null
  size?: number
}

const STRINGS = 6
const FRETS = 4

/** SVG guitar chord box. Strings run left (low E) to right (high e). */
export function ChordDiagram({ name, frets, fingers, size = 92 }: Props) {
  const w = size
  const h = size * 1.2
  const padX = w * 0.16
  const top = h * 0.24
  const gridW = w - padX * 2
  const gridH = h - top - h * 0.08
  const sx = gridW / (STRINGS - 1)
  const fy = gridH / FRETS
  const x = (s: number) => padX + s * sx
  const y = (f: number) => top + (f - 0.5) * fy

  if (!frets) {
    return (
      <figure className="flex flex-col items-center gap-1" aria-label={`${name}: no diagram`}>
        <div
          className="grid place-items-center rounded-lg border border-dashed border-line text-xs text-stone-500"
          style={{ width: w, height: h }}
        >
          no shape
        </div>
        <figcaption className="font-mono text-sm font-semibold text-chord">{name}</figcaption>
      </figure>
    )
  }

  const f = parseFingering(frets, fingers, FRETS)
  const rel = (fret: number) => fret - f.baseFret + 1

  return (
    <figure className="flex flex-col items-center gap-1">
      {/* overflow: the starting-fret label ("3fr") sticks out on the left */}
      <svg overflow="visible" width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${name} chord: ${frets}`}>
        {/* nut or starting-fret label */}
        {f.baseFret === 1 ? (
          <rect x={padX - 1} y={top - 3} width={gridW + 2} height={4} rx={1} fill="#e7e5e4" />
        ) : (
          <text x={padX - 6} y={y(1) + 4} fontSize={10} textAnchor="end" fill="#a39b93">
            {f.baseFret}fr
          </text>
        )}
        {Array.from({ length: FRETS + 1 }, (_, i) => (
          <line key={`f${i}`} x1={padX} x2={padX + gridW} y1={top + i * fy} y2={top + i * fy} stroke="#57534e" strokeWidth={1} />
        ))}
        {Array.from({ length: STRINGS }, (_, s) => (
          <line key={`s${s}`} x1={x(s)} x2={x(s)} y1={top} y2={top + gridH} stroke="#78716c" strokeWidth={1 + (STRINGS - s) * 0.15} />
        ))}
        {f.barre && (
          <rect
            x={x(f.barre.from) - sx * 0.32}
            y={y(rel(f.barre.fret)) - sx * 0.32}
            width={x(f.barre.to) - x(f.barre.from) + sx * 0.64}
            height={sx * 0.64}
            rx={sx * 0.32}
            opacity={0.95}
            fill="#fbbf24"
          />
        )}
        {f.frets.map((fret, s) => {
          if (fret === null) {
            return (
              <text key={s} x={x(s)} y={top - 9} fontSize={11} textAnchor="middle" fill="#a39b93">
                ×
              </text>
            )
          }
          if (fret === 0) {
            return <circle key={s} cx={x(s)} cy={top - 13} r={3.6} fill="none" stroke="#d6d3d1" strokeWidth={1.3} />
          }
          const onBarre = f.barre && f.barre.fret === fret && s >= f.barre.from && s <= f.barre.to
          return (
            <g key={s}>
              {!onBarre && <circle cx={x(s)} cy={y(rel(fret))} r={sx * 0.42} fill="#fbbf24" />}
              {f.fingers[s] && !onBarre && (
                <text x={x(s)} y={y(rel(fret)) + sx * 0.21} fontSize={sx * 0.6} fontWeight={700} textAnchor="middle" fill="#1c1917">
                  {f.fingers[s]}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption className="font-mono text-sm font-semibold text-chord">{name}</figcaption>
    </figure>
  )
}
