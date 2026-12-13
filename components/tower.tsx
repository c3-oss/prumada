"use client"
import { useEffect, useRef } from "react"

type Point = [number, number]
const mix = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
export function drawTower(canvas: HTMLCanvasElement, view = 0, night = false) {
  const c = canvas.getContext("2d")!
  canvas.width = 1440
  canvas.height = 1320
  c.scale(1.2, 1.2)
  let state = 92
  const rand = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
  function poly(v: number, ...points: Point[]) {
    c.fillStyle = "rgb(" + [v, v, v].join(",") + ")"
    c.beginPath()
    points.forEach(([x, y]) => c.lineTo(x, y))
    c.closePath()
    c.fill()
  }
  function line(a: Point, b: Point, w = 1, tone = 0) {
    c.strokeStyle = "rgb(" + [tone, tone, tone].join(",") + ")"
    c.lineWidth = w
    c.beginPath()
    c.moveTo(...a)
    c.lineTo(...b)
    c.stroke()
  }
  const corner: Point = [630 + view * 18, 274],
    foot: Point = [564 - view * 45, 1260]
  function face(left: boolean) {
    const edge: Point = left ? [218 + view * 54, 517] : [985 + view * 45, 437]
    const end: Point = left ? [-169 + view * 90, 1230] : [1336 + view * 60, 1280]
    const point = (x: number, y: number) => mix(mix(corner, foot, y), mix(edge, end, y), x)
    function box(x: number, y: number, X: number, Y: number, v: number) {
      poly(v, point(x, y), point(X, y), point(X, Y), point(x, Y))
    }
    box(0, 0, 1, 1, left ? 39 : 160)
    for (let k = 0; k < 480; k++) {
      const x = rand()
      line(point(x, 0), point(x, 1), rand() * 1.6, left ? rand() * 78 : 90 + rand() * 120)
    }
    for (let i = 0; i < 12; i++) {
      const y = 0.056 + i * 0.055 + i * i * 0.0026,
        d = 0.053 + (2 * i + 1) * 0.0026
      if (y >= 1) break
      box(0, y, 1, y + d * 0.88, left ? 17 : 34)
      const n = left ? 9 : 7
      for (let j = 0; j < n; j++) {
        const x = 0.018 + (0.968 * j) / n,
          w = 0.968 / n
        box(x, y, x + w * 0.96, y + d * 0.79, rand() * 66)
        for (let l = 0; l < 3; l++) {
          const a = x + l * w * 0.31
          box(a, y + d * 0.13, a + w * 0.27, y + d * 0.69, rand() < 0.2 ? 206 : rand() * (left ? 84 : 146))
          box(a, y + d * 0.21, a + w * 0.27, y + d * 0.25, 8)
          if (rand() < 0.23)
            for (let m = 0; m < 7; m++)
              box(a, y + d * (0.3 + m * 0.05), a + w * 0.27, y + d * (0.32 + m * 0.05), 40)
        }
        if (j % 3 !== 2) {
          box(x, y + d * 0.57, x + w, y + d * 0.87, left ? 32 : 134)
          for (let z = 0; z < 11; z++)
            line(point(x + (w * z) / 11, y + d * 0.45), point(x + (w * z) / 11, y + d * 0.79), 1, 4)
          box(x, y + d * 0.43, x + w, y + d * 0.46, 0)
        }
        if (rand() < 0.21) {
          box(x, y + d * 0.36, x + w * 0.46, y + d * 0.57, 214)
          for (let r = 1; r < 6; r++)
            box(x + 0.003, y + d * (0.36 + r * 0.03), x + w * 0.4, y + d * (0.37 + r * 0.03), 22)
        }
        box(x - 0.012, y, x, y + d, left ? 69 : 222)
      }
      box(-0.005, y + d * 0.82, 1, y + d, left ? 74 : 193)
      box(0, y + d * 0.94, 1, y + d, 7)
      box(0, y + d * 0.81, 1, y + d * 0.84, 229)
    }
    for (const x of [0, 0.323, 0.646, 0.966]) {
      box(x, 0, x + 0.023, 1, left ? 51 : 189)
      box(x + 0.02, 0, x + 0.026, 1, 5)
    }
    box(0, 0, 1, 0.052, left ? 60 : 202)
    box(0, 0.034, 1, 0.045, 6)
    for (let k = 0; k < 68; k++) {
      const x = rand()
      line(point(x, 0.001), point(x, 0.003 + rand() * 0.034), rand() * 2, left ? 0 : 104)
    }
    box(0, 0, 1, 0.005, 0)
  }
  for (const [x, y] of [
    [293, 510],
    [478, 395],
    [726, 380],
    [858, 419],
    [953, 444],
  ]) {
    const top = y - 72 - rand() * 124
    line([x, y], [x + 4, top], 2)
    for (let j = 0; j < 7; j++)
      line([x - 27 + j * 8, top + 17 - j * 1.1], [x - 28 + j * 8, top + 40 - j * 1.6], 1.6)
    line([x - 36, top + 31], [x + 34, top + 20], 2)
    line([x, top + 48], [x + 48, y], 0.9)
  }
  line([586, 256], [593, 28], 3)
  line([586, 195], [540, 248])
  line([591, 52], [464, 328])
  line([591, 52], [799, 321])
  for (let i = 0; i < 6; i++) line([574, 48 + i * 12], [600, 48 + i * 12], 1.5)
  poly(18, [457, 212], [560, 152], [554, 387], [439, 410])
  poly(145, [560, 152], [736, 220], [755, 410], [554, 387])
  for (let i = 0; i < 145; i++) {
    const x = rand() * 170
    line([560 + x, 155 + x * 0.38], [557 + x, 338], rand() * 2, rand() * 190)
  }
  poly(8, [449, 211], [561, 144], [744, 217], [744, 226], [560, 155], [449, 221])
  for (let y = 194; y < 343; y += 10) line([572, y], [596, y + 7], 2)
  line([572, 182], [568, 339], 4)
  line([598, 189], [594, 339], 3)
  face(true)
  face(false)
  for (let j = 0; j < (night ? 14 : 0); j++) {
    const x = 85 + rand() * 304,
      y = 198 + rand() * 166,
      r = 4 + rand() * 14
    poly(188, [x - r, y - 4], [x, y], [x + r, y - 9], [x + 5, y], [x, y + 4])
  }
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = "#111"
    c.lineWidth = i === 1 ? 5 : 1.6
    c.beginPath()
    c.moveTo(50, 988 + 36 * i)
    c.quadraticCurveTo(686, 733 + 69 * i, 1280, 398 + 25 * i)
    c.stroke()
  }
  const pixels = c.getImageData(0, 0, 1440, 1320),
    a = pixels.data
  for (let i = 0; i < a.length; i += 4) {
    if (!a[i + 3]) continue
    const light = a[i] + (rand() - 0.5) * 188 + (rand() - 0.5) * 43 > 134
    const rgb = light ? (night ? [156, 166, 157] : [223, 203, 166]) : [4, 9, 12]
    a[i] = rgb[0]
    a[i + 1] = rgb[1]
    a[i + 2] = rgb[2]
  }
  c.putImageData(pixels, 0, 0)
}
function windowShape(i: number, j: number) {
  const left = j >= 0,
    n = left ? 9 : 7
  const edge: Point = left ? [218, 517] : [985, 437],
    end: Point = left ? [-169, 1230] : [1336, 1280]
  const y = 0.056 + i * 0.055 + i * i * 0.0026,
    d = 0.053 + (2 * i + 1) * 0.0026,
    x = 0.018 + (0.968 * Math.abs(j)) / n
  const point = (u: number, v: number) => mix(mix([630, 274], [564, 1260], v), mix(edge, end, v), u).join(",")
  return [
    point(x, y + d * 0.14),
    point(x + 0.26 / n, y + d * 0.14),
    point(x + 0.26 / n, y + d * 0.69),
    point(x, y + d * 0.69),
  ].join(" ")
}
export function Tower() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    drawTower(ref.current!)
    const node = ref.current!.parentElement!
    function gaze(e: PointerEvent) {
      node.style.setProperty("--look", String((2 * e.clientX) / innerWidth - 1))
      node.style.setProperty("--lift", String((2 * e.clientY) / innerHeight - 1))
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) node.querySelector("svg")?.pauseAnimations()
    window.addEventListener("pointermove", gaze)
    return () => window.removeEventListener("pointermove", gaze)
  }, [])
  return (
    <div className="tower" aria-hidden="true">
      <div className="sun" />
      <canvas ref={ref} />
      <svg viewBox="0 0 1200 1100">
        <g className="lights">
          {[
            [1, 4],
            [6, 2],
            [0, -2],
            [3, 8],
            [5, -1],
            [6, 5],
            [2, -3],
            [3, 3],
          ].map(([a, b], i) => (
            <polygon
              key={i}
              points={windowShape(a, b)}
              style={{ animationDelay: -i * 3.3 + "s", animationDuration: 12 + i + "s" }}
            />
          ))}
        </g>
        <g className="flock">
          {Array.from({ length: 13 }, (_, j) => (
            <g key={j} transform={`translate(${80 + 22 * j} ${285 + 35 * Math.sin(j * 23) - j * 4})`}>
              <path style={{ animationDelay: -0.28 * j + "s" }} fill="#dfcdac" d="M-10 -4L0 0L11 -7L2 3H-2Z" />
            </g>
          ))}
        </g>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            stroke="#928675"
            fill="none"
            d={`M40 ${970 + i * 35} Q685 ${735 + i * 55} 1280 ${400 + i * 30}`}
          >
            <animate
              attributeName="d"
              dur={5 + i + "s"}
              repeatCount="indefinite"
              values={`M40 ${970 + i * 35} Q685 ${735 + i * 55} 1280 ${400 + i * 30};M40 ${970 + i * 35} Q685 ${750 + i * 55} 1280 ${400 + i * 30};M40 ${970 + i * 35} Q685 ${735 + i * 55} 1280 ${400 + i * 30}`}
            />
          </path>
        ))}
      </svg>
    </div>
  )
}
