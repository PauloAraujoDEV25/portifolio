export function GeometricShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Large rotating hexagon */}
      <div className="absolute -top-20 -right-20 h-80 w-80 opacity-[0.03]">
        <svg viewBox="0 0 200 200" className="h-full w-full animate-spin" style={{ animationDuration: "60s" }}>
          <polygon
            points="100,10 180,50 180,150 100,190 20,150 20,50"
            fill="none"
            stroke="hsl(168, 80%, 50%)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Floating triangle */}
      <div className="absolute top-1/3 -left-10 h-40 w-40 opacity-[0.04] animate-float">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <polygon
            points="50,10 90,90 10,90"
            fill="none"
            stroke="hsl(168, 80%, 50%)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Small diamond */}
      <div className="absolute bottom-1/4 right-1/4 h-20 w-20 opacity-[0.05] animate-float" style={{ animationDelay: "2s" }}>
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <rect
            x="15"
            y="15"
            width="70"
            height="70"
            fill="none"
            stroke="hsl(168, 80%, 50%)"
            strokeWidth="1"
            transform="rotate(45 50 50)"
          />
        </svg>
      </div>

      {/* Circle outline */}
      <div className="absolute top-1/2 right-10 h-32 w-32 opacity-[0.03] animate-pulse-glow">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="hsl(168, 80%, 50%)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Grid dots */}
      <div className="absolute bottom-10 left-10 opacity-[0.04]">
        <svg width="120" height="120" viewBox="0 0 120 120">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 24}
                cy={row * 24}
                r="1.5"
                fill="hsl(168, 80%, 50%)"
              />
            ))
          )}
        </svg>
      </div>
    </div>
  )
}
