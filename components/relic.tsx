export function Relic({ kind }: { kind: number }) {
  const list = (n: number) => Array.from({ length: n }, (_, j) => j)
  return (
    <svg
      aria-hidden="true"
      className={"relic object" + kind}
      viewBox="0 0 140 100"
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
    >
      {kind === 0 && (
        <>
          <ellipse cx="70" cy="55" rx="59" ry="29" />
          {list(6).map((i) => (
            <ellipse key={i} cx="70" cy={50 + i} rx="59" ry="29" />
          ))}
          <ellipse cx="70" cy="50" rx="50" ry="22" />
          <path d="M53 49v-9q17-7 34 0v9h-4v-6q-13-5-26 0v6Z" fill="currentColor" />
          {list(28).map((i) => (
            <path key={i} d={`M${20 + i * 3.6} ${61 + 11 * Math.sin(i * 0.11)}l7 -7`} />
          ))}
        </>
      )}
      {kind === 1 && (
        <>
          <path d="M9 38l102-18 18 28-105 24zM24 72v8l105-25v-7M9 38v9l15 33" />
          {list(22).map((i) => (
            <path key={i} d={`M${15 + i * 4.5} ${40 - i * 0.8}q${12 * Math.sin(i * 7)} 9 11 27`} />
          ))}
          <ellipse cx="69" cy="44" rx="11" ry="5" />
          <ellipse cx="69" cy="44" rx="5" ry="2" />
        </>
      )}
      {kind === 2 && (
        <>
          <path d="M20 22h76q27 0 27 29v35H91V60q0-7-9-7H20" />
          {list(12).map((i) => (
            <path key={i} d={`M20 ${22 + i * 2.6}H86q${36 - i * 2.6} 0 ${36 - i * 2.6} ${35 - i * 2.6}v29`} />
          ))}
          <ellipse cx="20" cy="37" rx="9" ry="16" fill="var(--paper)" />
          <ellipse cx="20" cy="37" rx="6" ry="12" />
          <path d="M79 18v39h6V18ZM87 18v39" />
        </>
      )}
      {kind === 3 && (
        <g transform="rotate(-28 70 50)">
          <circle cx="32" cy="50" r="18" />
          <circle cx="32" cy="50" r="14" />
          <path d="M50 46h74v8h-5v13h-7v-6h-6v6h-7V54H50Z" fill="currentColor" />
          <path d="M52 50h69" stroke="var(--paper)" />
        </g>
      )}
    </svg>
  )
}
