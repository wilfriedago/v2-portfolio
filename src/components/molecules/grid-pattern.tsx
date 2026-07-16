export type GridPatternProps = React.SVGProps<SVGSVGElement> & {
  width: number
  height: number
  x: number
  y: number
  squares?: [number, number][]
}

export function GridPattern({ height, squares, width, x, y, ...props }: GridPatternProps) {
  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern
          id="grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill="url(#grid-pattern)" />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([a, b]) => (
            <rect
              strokeWidth="0"
              key={`${a}-${b}`}
              width={width + 1}
              height={height + 1}
              x={a * width}
              y={b * height}
            />
          ))}
        </svg>
      )}
    </svg>
  )
}
