"use client"
import { useEffect, useRef } from "react"
import { drawTower } from "./tower"
import { Water } from "./water"
import { tone } from "@/lib/audio"
export function Device({ pt, ch, v, set }: { pt: boolean; ch: number; v: number[]; set?: (a: number[]) => void }) {
  const pic = useRef<HTMLCanvasElement>(null)
  const [a, b, c, d] = v
  useEffect(() => {
    if (pic.current) drawTower(pic.current, (a - 4) / 3, true)
  }, [a])
  function change(i: number, n: number) {
    set?.(v.map((x, j) => (j === i ? n : x)))
    tone(240 + n * 29, 0.09)
  }
  function slider(i: number, title: string, max = 8) {
    return (
      set && (
        <label>
          {title}
          <input
            type="range"
            aria-label={title}
            min="0"
            max={max}
            value={v[i]}
            onChange={(e) => change(i, +e.target.value)}
          />
          {v[i]}
        </label>
      )
    )
  }
  const f = [440, 220, 880][a],
    count = [2, 5, 4][a]
  const sums = [a + b, b + c, c + d, a + c]
  return (
    <div className="device">
      {ch === 0 && (
        <div className="dial">
          <b style={{ rotate: a * 90 + "deg" }}>↑</b>
          <span>N 8</span>
          <span>{pt ? "L" : "E"} 1</span>
          <span>S 6</span>
          <span>{pt ? "O" : "W"} 3</span>
        </div>
      )}
      {ch === 0 && slider(0, pt ? "Direção" : "Bearing", 3)}
      {ch === 1 && (
        <>
          <div className="negative">
            <canvas ref={pic} />
            <i style={{ left: 10 + a * 10 + "%" }} />
            {a === 4 && <b>○　△　□</b>}
          </div>
          {slider(0, pt ? "Paralaxe" : "Parallax")}
        </>
      )}
      {ch === 2 && (
        <>
          <div className="pulse">
            {f} Hz<p>{(a === 1 ? "●·" : "● ").repeat(count)}</p>
          </div>
          {slider(0, pt ? "Canal" : "Channel", 2)}
          {set && (
            <button
              onClick={() => {
                for (let i = 0; i < count; i++) {
                  tone(f, 0.14, 0.55, i * 0.4)
                  if (a === 1) tone(f, 0.12, 0.1, i * 0.4 + 0.18)
                }
              }}
            >
              {pt ? "Ouvir sinal ◁" : <>Play trace ◁</>}
            </button>
          )}
        </>
      )}
      {ch === 3 && (
        <>
          <div className="trace">
            <div>
              {Array.from("RVEALSODWCIOTRDN").map((l, i) => (
                <b key={i}>{l}</b>
              ))}
            </div>
            <div style={{ translate: (a - 5) * 7 + "% " + (b - 2) * 7 + "%" }}>
              {Array.from({ length: 16 }, (_, i) => (
                <b key={i}>{[1, 6, 10, 14].includes(i) ? "◯" : ""}</b>
              ))}
            </div>
          </div>
          {slider(0, pt ? "Leste" : "East")}
          {slider(1, pt ? "Sul" : "South")}
        </>
      )}
      {ch === 4 && (
        <>
          <div className="flood">
            <Water amount={a + b + c + d} />
            <div>
              {sums.map((n, i) => (
                <span key={i} className={n === [7, 5, 9, 8][i] ? "hit" : ""}>
                  {n} / {[7, 5, 9, 8][i]}
                </span>
              ))}
            </div>
          </div>
          {Array.from("ABCD").map((l, i) => (
            <div key={l}>{slider(i, l, 9)}</div>
          ))}
        </>
      )}
      {ch === 5 && (
        <div className="keys">
          {(pt ? ["Porteiro", "Criança", "Enfermeira", "Alfaiate"] : ["Porter", "Child", "Nurse", "Tailor"]).map(
            (s, i) => (
              <button key={s} disabled={!set} onClick={() => change(i, (v[i] + 1) % 5)}>
                {s}
                <strong>{v[i] || "–"}</strong>
              </button>
            ),
          )}
        </div>
      )}
      {ch === 6 && (
        <div className="reels">
          <b>✳</b>
          <b>✳</b>
        </div>
      )}
    </div>
  )
}
