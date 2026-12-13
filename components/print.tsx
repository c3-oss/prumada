import { useRef } from "react"

export function Print({ ch }: { ch: number }) {
  const group = useRef<SVGGElement>(null)
  const ink = "var(--ink)",
    paper = "var(--paper)",
    red = "var(--red)"
  const series = (n: number) => Array.from({ length: n }, (_, i) => i)
  return (
    <svg
      className="print"
      viewBox="0 0 600 142"
      aria-hidden="true"
      onPointerMove={(e) => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const box = e.currentTarget.getBoundingClientRect()
        group.current?.setAttribute(
          "transform",
          "translate(" + (26 - (52 * (e.clientX - box.left)) / box.width) + " 0)",
        )
      }}
    >
      <defs>
        <pattern id="screen" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4L4 0" stroke={ink} strokeWidth="1.8" />
        </pattern>
        <pattern id="flats" width="17" height="12" patternUnits="userSpaceOnUse">
          <rect width="17" height="12" fill={ink} />
          <path d="M1 1H14V7H1Z" fill="url(#screen)" stroke={paper} opacity=".45" />
          <path d="M0 10h17" stroke={paper} opacity=".3" />
        </pattern>
      </defs>
      <rect width="600" height="142" fill={ch === 1 ? red : paper} />
      <circle cx={[425, 161, 254, 416, 97, 378, 250][ch]} cy={88 - ch * 8} r="63" fill={ch === 1 ? ink : red} />
      {series(32).map((i) => {
        const h = 14 + ((i * 31 + ch * 9) % 37) + ch * 5
        return (
          <g key={i} transform={`translate(${i * 20} ${142 - h})`}>
            <rect width={12 + (i % 8)} height={h} fill="url(#screen)" />
            <path d="M4 0v-17m-5 7h12m-8 -3h12" stroke={ink} />
          </g>
        )
      })}
      <g ref={group} fill={ink}>
        {ch === 0 && (
          <>
            <path d="M-40 143V133L256 106L505 120L640 110V150M88 123V39Q161 14 234 39V117ZM79 39Q160 6 243 39ZM126 29V16H184V29" />
            {series(18).map((i) => (
              <path key={i} d={`M${90 + i * 3} 41v80`} stroke={paper} opacity={0.6 - i * 0.03} />
            ))}
            <path
              d="M204 113V16h17v97M204 24h17m-17 12h17m-17 12h17m-17 12h17m-17 12h17m-17 12h17m-17 12h17"
              stroke={paper}
              fill="none"
            />
            <path d="M233 66H286V130M233 72H280V130" fill="none" stroke={ink} strokeWidth="4" />
          </>
        )}
        {ch === 1 &&
          series(6).map((i) => (
            <g
              key={i}
              transform={`translate(${110 * i - 28} ${11 + 21 * Math.sin(0.6 * i)}) rotate(${12 - i * 5})`}
            >
              <rect width="91" height="102" fill={paper} />
              <rect x="6" y="5" width="79" height="80" />
              <path d="M12 85V48L60 16L79 38V85Z" fill="url(#flats)" stroke={paper} />
              <path d="M38 -9v24" stroke={ink} strokeWidth="7" />
            </g>
          ))}
        {ch === 2 &&
          series(4).map((i) => (
            <g key={i} transform={`translate(${i * 189 + 14} 0)`}>
              <path d="M-9 150L-3 11H3L8 150M-33 20h66v6h-66zM-27 36h54v4h-54z" />
              {series(6).map((j) => (
                <path
                  key={j}
                  d={`M${j * 11 - 27} 17q100 ${32 + j * 11} 189 0`}
                  fill="none"
                  stroke={ink}
                  strokeWidth={(j % 2) + 1}
                />
              ))}
            </g>
          ))}
        {ch === 3 &&
          series(13).map((i) => (
            <g key={i} transform={`translate(${i * 55 - 45} ${(i % 3) * 16}) skewY(-12)`}>
              <path d="M0 142V8H46V165Z" fill="url(#flats)" />
              <path d="M46 8l9 13v160h-9Z" />
            </g>
          ))}
        {ch === 4 && (
          <>
            {series(6).map((i) => (
              <path
                key={i}
                d={`M${180 + 53 * i} 165V${21 + 16 * i}H650`}
                fill="none"
                stroke={ink}
                strokeWidth="12"
              />
            ))}
            <g transform="translate(305 75)" stroke={ink} strokeWidth="9">
              <circle r="54" fill="none" />
              <circle r="10" />
              {series(6).map((i) => (
                <path key={i} transform={`rotate(${60 * i})`} d="M0 0V54" />
              ))}
            </g>
          </>
        )}
        {ch === 5 && (
          <>
            {series(12).map((i) => (
              <path
                key={i}
                transform={`translate(${58 * i - 41} ${39 - (i - 6) ** 2 * 0.6}) rotate(${i * 3 - 18})`}
                d="M0 0H53L49 84L39 79L10 85L-3 82Z"
                fill={i % 3 === 0 ? paper : ink}
                stroke={ink}
              />
            ))}
            <path d="M-50 5Q300 77 650 5" stroke={ink} strokeWidth="2" fill="none" />
          </>
        )}
        {ch === 6 && (
          <>
            <path d="M-50 0h179v145H-50ZM396 0h240v145H396Z" fill="url(#flats)" />
            <path d="M-50 111H650V155H-50ZM328 94h42v20h-91v-14l21-2 8-14h37l9 12z" />
            <path d="M-50 133H650" stroke={paper} strokeDasharray="42 16" strokeWidth="2" />
          </>
        )}
        {series(3).map((i) => (
          <path
            key={i}
            d={`M-56 ${i * 11 - 14}Q350 ${49 + i * 31} 666 ${-11 + i * 5}`}
            fill="none"
            stroke={ink}
            strokeWidth={i === 1 ? 2 : 1}
          />
        ))}
      </g>
    </svg>
  )
}
