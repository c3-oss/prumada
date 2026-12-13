import { receivers } from "@/lib/voices"
import type { Score } from "@/lib/score"

type Language = { pt: boolean }

function Shirt({ pt }: Language) {
  const upper = pt
    ? "a manga direita veste o braço de quem ficou"
    : "the right sleeve fits the arm of the one who stayed"
  const lower = pt ? "a manga esquerda veste a casa inteira" : "the left sleeve fits the whole house"
  return (
    <svg viewBox="0 0 440 222" className="interlude linen" role="img" aria-label={upper + ". " + lower}>
      <defs>
        <path id="selvage" d="M49 118 119 30 184 13 Q214 72 250 13 L318 30 389 118" />
        <path id="seam" d="M116 66 L128 170 Q130 201 159 201 H272 Q303 201 304 170 L317 66" />
      </defs>
      <g fill="none" stroke="currentColor" opacity=".45" strokeWidth=".8">
        <path d="M52 119 90 146 127 101 M306 101 350 146 386 119 M194 11 Q216 38 240 11" strokeDasharray="3 4" />
        <path d="M200 73v142m35-142v142M200 99h35m-35 21h35m-35 21h35m-35 21h35m-35 21h35m-35 21h35" />
      </g>
      <text>
        <textPath href="#selvage" textLength="418">
          {upper}
        </textPath>
      </text>
      <text>
        <textPath href="#seam" textLength="407">
          {lower}
        </textPath>
      </text>
      <text x="217" y="64" textAnchor="middle" fill="#9cc4a2" letterSpacing="4">
        {pt ? "CASA" : "HOME"}
      </text>
      <path d="M237 62C296 60 234 136 324 154S432 140 418 218" fill="none" stroke="#9cc4a2" strokeWidth=".8" />
    </svg>
  )
}

function MissingRoom({ pt }: Language) {
  const a = pt ? "doze" : "twelve",
    b = pt ? "treze" : "thirteen"
  const phrase = pt ? "havia um quarto dentro do intervalo" : "there was a room inside the interval"
  return (
    <svg className="interlude interval" viewBox="0 0 440 228" role="img" aria-label={phrase}>
      <defs>
        <path id="worn" d="M136 75 C144 212 256 220 304 75" />
      </defs>
      {[a, b].map((word, k) => (
        <g key={word} transform={`translate(${k * 287} 0)`}>
          {Array.from({ length: 7 }, (_, j) => (
            <text
              key={j}
              x={k ? 18 : 135}
              textAnchor={k ? "start" : "end"}
              y={26 + j * 30}
              opacity={1 - j * 0.11}
              letterSpacing={j === 2 ? "4" : "0"}
            >
              {word}
            </text>
          ))}
        </g>
      ))}
      <text className="looseType" textAnchor="middle" fontStyle="italic">
        <textPath href="#worn" startOffset="50%" textLength={229}>
          {phrase}
        </textPath>
      </text>
      <g className="sleeper" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M181 107h78v-8m-78-11v28m78-13v13m-78-13h78m-74-4q7-10 18-2l51 6" />
        <path d="M220 80V0" strokeDasharray="1 6" />
        <ellipse cx="220" cy="82" rx="9" ry="2" />
      </g>
    </svg>
  )
}

function WaterClock({ pt }: Language) {
  const words = pt ? "a hora pinga até furar o ontem" : "the hour drips a hole in yesterday"
  return (
    <svg viewBox="0 0 450 300" className="interlude waterClock" role="img" aria-label={words}>
      <defs>
        <path id="drain" d="M32 154H182Q210 154 219 179Q239 243 283 244" />
        <pattern id="mezzotint" width="3" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0l3 4" stroke="currentColor" strokeWidth=".65" />
        </pattern>
      </defs>
      <path d="M19 112H232L88 181H19ZM233 113V209L88 238V181Z" fill="url(#mezzotint)" opacity=".43" />
      <path d="M26 113H231L96 177" fill="none" stroke="currentColor" opacity=".62" />
      <path
        d="M135 107C88 55 161 0 235 25S324 95 301 198S247 135 222 116Q169 144 135 107"
        fill="var(--paper)"
        stroke="currentColor"
        strokeWidth="1"
      />
      {Array.from({ length: 4 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 2} ${i * 2})`}
          d="M118 82Q132 141 218 118 C259 87 245 230 278 226"
          fill="none"
          stroke="currentColor"
          strokeWidth=".7"
        />
      ))}
      <g className="warpedHours" textAnchor="middle">
        {[
          [237, 48],
          [266, 64],
          [290, 99],
          [289, 147],
          [281, 201],
          [261, 146],
          [244, 110],
          [195, 111],
          [151, 89],
          [152, 63],
          [177, 46],
          [206, 40],
        ].map(([x, y], i) =>
          i === 5 ? null : (
            <text
              key={i}
              transform={`translate(${x} ${y}) rotate(${i === 4 ? 10 : 0}) scale(1 ${[3, 4].includes(i) ? 2.1 : 1})`}
            >
              {i + 1}
            </text>
          ),
        )}
      </g>
      <path d="M218 80L187 57m31 23c53 12 50 62 60 81" stroke="var(--red)" strokeWidth="1.6" fill="none" />
      <circle cx="218" cy="80" r="3" fill="var(--red)" />
      <text className="leak">
        <textPath href="#drain" textLength="287">
          {words}
        </textPath>
      </text>
      <text className="fallingDigit" x="277" y="257">
        6
      </text>
      <g stroke="currentColor" fill="none" opacity=".55">
        <ellipse cx="283" cy="280" rx="30" ry="3" />
        <ellipse cx="283" cy="280" rx="55" ry="7" />
      </g>
    </svg>
  )
}

export function Interlude({ chapter, room, pt }: Language & { chapter: number; room: number }) {
  if (chapter === 0 && room === 2) return <Shirt pt={pt} />
  if (chapter === 3 && room === 0) return <MissingRoom pt={pt} />
  if (chapter === 4 && room === 0) return <WaterClock pt={pt} />
  return null
}

export function Mouth({ pt, speaking }: Language & { speaking: boolean }) {
  return (
    <svg className={"mouth" + (speaking ? " speaking" : "")} viewBox="0 0 420 177" aria-hidden="true">
      <defs>
        <path id="lip" d="M22 82Q143 31 182 44 Q211 53 238 44Q275 32 398 82" />
        <path id="jaw" d="M31 110Q210 218 389 110" />
      </defs>
      <g className="upper">
        <text>
          <textPath href="#lip" textLength="390">
            {pt ? "a boca é um quarto sem móveis" : "a mouth is an unfurnished room"}
          </textPath>
        </text>
        <path d="M14 90Q142 55 210 79Q292 55 406 90Q280 68 211 87Q153 68 14 90" />
      </g>
      <g className="lower">
        <text>
          <textPath href="#jaw" textLength="366">
            {pt ? "a língua paga aluguel" : "the tongue pays rent"}
          </textPath>
        </text>
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M17 91Q207 ${97 + i * 6} 403 91`} fill="none" stroke="currentColor" strokeWidth=".8" />
        ))}
      </g>
      <path d="M0 90H420" stroke="var(--red)" opacity=".55" strokeDasharray="1 4" />
    </svg>
  )
}

export function Radio({ pt, score, active }: Language & { score: Score; active: boolean }) {
  const playing = active && score.cue >= 0
  return (
    <aside className="transmission">
      <button
        className="small"
        onClick={() =>
          playing
            ? score.stop()
            : score.play([
                { cue: 0, voice: 7, caption: receivers[7][+pt] },
                { cue: 1, gap: 60000, caption: pt ? "um minuto de silêncio" : "one minute of silence" },
                { cue: 2, voice: 8, caption: receivers[8][+pt] },
              ])
        }
      >
        {playing ? "◌" : "◉"}　04.50　/　Rádio Véspera
      </button>
      {playing && score.cue === 1 && (
        <svg className="minute" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" stroke="currentColor" strokeDasharray="1 3.608" fill="none" />
          <circle cx="50" cy="6" r="2.5" fill="var(--red)" />
        </svg>
      )}
      {active && score.caption && (
        <p role="status" className="caption">
          {score.caption}
        </p>
      )}
    </aside>
  )
}

export function Eyes({ pt, plate, beats }: Language & { plate: number; beats: number }) {
  const open = [
    [true, true, false],
    [true, true, true],
    [false, true, false],
  ][plate]
  return (
    <svg
      className="lids"
      viewBox="0 0 360 86"
      role="img"
      aria-label={open
        .map((v) => (v ? (pt ? "com pupila" : "with pupil") : pt ? "sem pupila" : "without pupil"))
        .join(", ")}
    >
      {open.map((pupil, j) => (
        <g key={j} transform={`translate(${60 + 120 * j} 46)`}>
          <g className="eyelid" key={beats}>
            <path
              d="M-48 0Q0-44 48 0Q0 40-48 0M-45-5Q0-52 45-6M-37 12Q0 36 37 12"
              fill="none"
              stroke="currentColor"
            />
            {Array.from({ length: 19 }, (_, k) => (
              <path
                key={k}
                d={`M${k * 4 - 36} ${-25 + (k - 9) ** 2 * 0.136}l${(k - 9) * 0.59} ${-4 - (k % 4)}`}
                fill="none"
                stroke="currentColor"
                strokeWidth=".7"
              />
            ))}
            <g transform={`translate(${(j - 1) * 6 + beats * 2 - 3} 0)`}>
              <circle r="16" stroke="currentColor" fill="none" />
              {pupil && <circle r="10" fill="currentColor" />}
              {pupil && <circle r="2.5" cx="4" cy="-4" fill="var(--paper)" />}
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}
