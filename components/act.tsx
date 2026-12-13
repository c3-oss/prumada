import { useState, useEffect, useRef } from "react"
import { Relic } from "./relic"
import { names, traces } from "@/lib/edition"
import type { Save } from "@/lib/save"
import { china, foley, knock, pluck, pour } from "@/lib/audio"
import { lid, materials, numerals, phone, poem, rests, seat, shaft } from "@/lib/passages"
import { calls, cups } from "@/lib/voices"
import type { Score } from "@/lib/score"
import { Mouth, Eyes } from "./verse"
import { Water } from "./water"
import { drawTower } from "./tower"

function Exposure({ index, beats, done }: { index: number; beats: number; done: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    drawTower(ref.current!, index - 1, true)
  }, [index])
  const correct = beats === [2, 3, 1][index]
  return (
    <div className="plate" style={{ background: beats === 4 ? "#ddd2b5" : "#621e19" }}>
      <canvas ref={ref} style={{ opacity: correct ? 0.94 : beats === 0 ? 0.05 : 0.27 }} />
      {correct && (
        <svg viewBox="0 0 200 100">
          <path
            d={["M120 90H80V13H100", "M12 80L90 30L140 82", "M100 13H120V90"][index]}
            stroke="#fff6cc"
            strokeWidth="2"
            fill="none"
          />
          {done && index === 0 && <path d="M92 81v-26q8 -16 16 0v26zm2 -41a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" />}
        </svg>
      )}
    </div>
  )
}

export function Act({
  s,
  i,
  update,
  go,
  active,
  score,
}: {
  score: Score
  active: boolean
  s: Save
  i: number
  update: (p: Partial<Save>) => void
  go: (n: number) => void
}) {
  const ch = s.chapter,
    v = s.controls[ch],
    done = s.unlocked > ch,
    pt = s.language === "pt-BR"
  const t = (a: string, b: string) => (pt ? b : a)
  const seq = s.drafts[ch]
  function setSeq(row: number[]) {
    update({ drafts: s.drafts.map((a, j) => (j === ch ? row : a)) })
  }
  const [selected, select] = useState(-1),
    [error, fail] = useState(false),
    [rehearsal, rehearse] = useState(false)
  const cue = active ? score.cue : -1
  const caption = active && score.caption && (
    <p className="caption" role="status">
      {score.caption}
    </p>
  )
  function put(a: number[], win = false, more: Partial<Save> = {}) {
    if (win) rehearse(false)
    if (win && !done) {
      if (ch === 2) foley("wire")
      if (ch === 3) foley("fold")
      if (ch === 4) foley("turn")
      if (ch === 6) knock(2)
    }
    update({
      ...more,
      controls: s.controls.map((row, j) => (j === ch ? a : row)),
      unlocked: win ? Math.max(ch + 1, s.unlocked) : s.unlocked,
    })
  }
  function field(j: number, n: number) {
    const a = [...v]
    a[j] = n
    return a
  }
  const retry = (
    <button
      className="small"
      onClick={() => {
        setSeq([])
        fail(false)
      }}
    >
      ↺ {t("Again", "De novo")}
    </button>
  )
  const ok = <div className="success">✳　{t("The way is open", "O caminho se abriu")}</div>
  const encore = (
    <button
      className="small"
      onClick={() => {
        setSeq([])
        fail(false)
        rehearse(true)
      }}
    >
      {t("Try this passage again", "Repetir esta passagem")}
    </button>
  )
  const back = (n: number, label: string) => (
    <button className="small" onClick={() => go(n)}>
      ← {label}
    </button>
  )
  const miss = error && (
    <div role="status">
      {t("Nothing moves.", "Nada se move.")} {retry}
    </div>
  )
  if (ch === 0 && i === 1) {
    const objects = materials(pt)
    const answer = s.lidHeard && cue < 0
    return done && !rehearsal ? (
      <div className="hatch">
        {ok}
        {encore}
      </div>
    ) : (
      <>
        <button
          className="echo"
          onClick={() => {
            if (cue >= 0) return score.stop()
            setSeq([])
            fail(false)
            score.play(lid(pt), () => update({ lidHeard: true }))
          }}
        >
          {cue >= 0 ? "∿" : "▷"}　{t("Put your ear to the lid", "Encoste o ouvido na tampa")}
        </button>
        <div className="impression" role="status">
          {cue >= 0
            ? score.caption || "·　".repeat(cue + 1)
            : answer
              ? t("Your turn", "Sua vez")
              : t("Try the surfaces", "Experimente os materiais")}
        </div>
        <div className="surfaces">
          {objects.map((word, n) => (
            <button
              key={n}
              disabled={cue >= 0}
              onClick={() => {
                knock(n)
                if (!answer) return
                const a = seq.length >= 3 ? [n] : [...seq, n]
                setSeq(a)
                fail(a.length === 3 && a.join("") !== "201")
                if (a.join("") === "201") put([], true)
              }}
            >
              <Relic kind={n} />
              {word}
            </button>
          ))}
        </div>
        <div>{seq.map((n) => ["◯", "▥", "◎"][n]).join("　")}</div>
        {miss}
      </>
    )
  }
  if (ch === 1) {
    if (i < 3)
      return (
        <>
          <Exposure index={i} beats={v[i]} done={done} />
          <Eyes plate={i} beats={v[i]} pt={pt} />
          <button
            disabled={done}
            onClick={() => {
              foley("shutter")
              put(field(i, (v[i] + 1) % 5))
            }}
          >
            {t("Expose", "Expor")}　{v[i]}″
          </button>
        </>
      )
    if (i === 3) {
      if (done)
        return (
          <>
            <div className="joined">
              <Exposure index={0} beats={2} done />
              <Exposure index={2} beats={1} done />
            </div>
            {ok}
          </>
        )
      const ready = v.slice(0, 3).join("") === "231"
      return (
        <>
          <div className="strip">
            {v.slice(0, 3).map((b, j) => (
              <button key={j} aria-pressed={!!(v[3] & (1 << j))} onClick={() => put(field(3, v[3] ^ (1 << j)))}>
                <Exposure index={j} beats={b} done={false} />
                {["06.00", "14.00", "22.00"][j]}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              if (ready && v[3] === 5) put(v, true)
              else fail(true)
            }}
          >
            {t("Make a print", "Revelar")}
          </button>
          {error && (
            <p>
              {!ready
                ? t("One of the three negatives is fogged.", "Um dos três negativos está velado.")
                : t("The edges do not meet.", "As bordas não se encontram.")}
            </p>
          )}
        </>
      )
    }
  }
  if (ch === 2) {
    if (i === 1)
      return (
        <>
          <div className="switchboard">
            {calls.map((_, j) => (
              <div key={j}>
                <button
                  onClick={() => {
                    fail(false)
                    put(field(0, j + 1))
                    go(2)
                  }}
                >
                  {["←", "↓", "→"][j]}　{numerals[j]} {v[1] & (1 << j) ? "•" : ""}
                </button>
                <i style={{ transform: "rotate(" + ((v[j + 2] || j + 1) - j - 1) * 7 + "deg)" }} />
                <button
                  disabled={done}
                  aria-label={t("Patch ", "Ligar ") + numerals[j]}
                  onClick={() => {
                    let n = (v[j + 2] % 3) + 1
                    if (n === j + 1) n = (n % 3) + 1
                    foley("plug")
                    put(field(j + 2, n))
                  }}
                >
                  {numerals[v[j + 2] - 1] || "○"}
                </button>
              </div>
            ))}
          </div>
          {done ? (
            ok
          ) : (
            <button
              onClick={() => {
                if (v[1] === 7 && v.slice(2).join("") === "312") put(v, true)
                else fail(true)
              }}
            >
              {t("Complete the circuit", "Fechar o circuito")}
            </button>
          )}
          {error && !done && (
            <p>
              {v[1] !== 7
                ? t("Three lines must be heard.", "Ouça as três linhas.")
                : t("Busy signal.", "Linha ocupada.")}
            </p>
          )}
        </>
      )
    if (i === 2) {
      const j = (v[0] || 2) - 1
      return (
        <>
          <div className="lineNumber">{numerals[j]}</div>
          <button
            className="handset"
            onClick={() => {
              if (cue >= 0) return score.stop()
              score.play(phone(pt, j), () => put(field(1, v[1] | (1 << j))))
            }}
          >
            <Mouth pt={pt} speaking={cue === 1} />
            ◖　{cue >= 0 ? t("Hang up", "Desligar") : t("Listen", "Ouvir")}
          </button>
          {caption}
          {cue < 0 && !!(v[1] & (1 << j)) && (
            <div className="impression">·　{t("Line heard", "Linha ouvida")}　·</div>
          )}
          {done && (
            <p>
              {t(
                "The replies arrive together. Three different clocks strike the same hour.",
                "As respostas chegam juntas. Três relógios diferentes batem a mesma hora.",
              )}
            </p>
          )}
          {back(1, t("Exchange", "Central"))}
        </>
      )
    }
  }
  if (ch === 3) {
    if (i === 2)
      return v[0] ? (
        back(1, t("Carry the sheet back", "Levar a folha de volta"))
      ) : (
        <button
          onClick={() => {
            foley("fold")
            put(field(0, 1))
          }}
        >
          {t("Lift the carbon", "Retirar o carbono")} ◩
        </button>
      )
    if (i === 1 || i === 3) {
      const mark = (v[1] ? 3 : 0) + (v[2] ? 2 : 0)
      return (
        <>
          <div className="blueprint">
            <svg viewBox="0 0 90 90" aria-hidden="true">
              <path
                d="M3 8H87V87H82M73 87H3V8M3 30H20M30 8V42H62M78 42H87M60 42V63M60 74V87M3 62H47M42 8V22H87"
                fill="none"
                stroke="currentColor"
              />
              <path
                d="M60 74q-10 0-10-11h10m3-21q0-15 15-15v15"
                fill="none"
                stroke="currentColor"
                strokeWidth=".4"
              />
            </svg>
            {Array.from({ length: 9 }, (_, j) => (
              <button
                key={j}
                disabled={i === 1 || done}
                aria-label={String(j + 1)}
                onClick={() => {
                  if (j === 8 && mark === 5 && v[0]) put(v, true)
                  else fail(true)
                }}
              >
                {j === 8 ? "⊔" : "·"}
              </button>
            ))}
            {v[0] === 1 && (
              <span
                style={{
                  transform:
                    "perspective(500px) rotateX(" + (v[1] ? 180 : 0) + "deg) rotateY(" + (v[2] ? 180 : 0) + "deg)",
                }}
              >
                ⊞
              </span>
            )}
          </div>
          {i === 1 &&
            !!v[0] &&
            [t("Fold across", "Dobra horizontal"), t("Fold down the middle", "Dobra vertical")].map((a, j) => (
              <button
                key={j}
                disabled={done}
                aria-pressed={!!v[j + 1]}
                onClick={() => {
                  foley("fold")
                  put(field(j + 1, 1 - v[j + 1]))
                }}
              >
                {a}
              </button>
            ))}
          {i === 3 && !done && back(1, t("Return to the plan", "Voltar à planta"))}
          {done ? ok : miss}
        </>
      )
    }
  }
  if (ch === 4) {
    if (i === 1)
      return (
        <>
          <div
            className="balance"
            style={{
              transform: "translateY(" + -Math.min(v[0], v[1]) * 7 + "px) rotate(" + (v[0] - v[1]) * 1.8 + "deg)",
            }}
          >
            <Relic kind={3} />
          </div>
          <div className="tanks">
            {[8, 5, 3].map((cap, j) => (
              <button
                key={j}
                aria-pressed={selected === j}
                disabled={s.key}
                onClick={() => {
                  if (selected < 0) {
                    select(j)
                    return
                  }
                  const n = Math.min(v[selected], cap - v[j])
                  const a = [...v]
                  a[selected] -= n
                  a[j] += n
                  if (n && j !== selected) {
                    pour(n, j)
                    put(a, false, { key: a.join("") === "440", history: [...s.history, v] })
                  }
                  select(-1)
                }}
              >
                <span style={{ height: cap * 19 + 30 }}>
                  <Water amount={Math.round((40 * v[j]) / cap)} />
                  <b>{v[j]}</b>
                </span>
                {cap} ℓ
              </button>
            ))}
          </div>
          {s.key ? (
            <button onClick={() => go(2)}>{t("Take the key", "Pegar a chave")} →</button>
          ) : (
            <>
              <button
                disabled={!s.history.length}
                onClick={() => {
                  select(-1)
                  put(s.history.at(-1)!, false, { history: s.history.slice(0, -1) })
                }}
              >
                ↶ {t("Undo", "Desfazer")}
              </button>
              <button
                onClick={() => {
                  select(-1)
                  put([8, 0, 0], false, { history: [] })
                }}
              >
                ↺
              </button>
            </>
          )}
        </>
      )
    if (i === 2) {
      if (!s.key) return back(1, t("The key is still underwater", "A chave ainda está submersa"))
      if (done && seq.join() === rests.join() && !rehearsal)
        return (
          <div className="echoPoem">
            {t("Mother, nobody sleeps.", "Mãe, ninguém dorme.")}
            {ok}
            {encore}
          </div>
        )
      const words = poem(pt)
      const scanning = cue >= 0
      return (
        <div className="shaft">
          <button
            className="lift"
            onClick={(event) => {
              if (scanning) return score.stop()
              event.currentTarget.parentElement?.scrollIntoView({ block: "nearest" })
              fail(false)
              setSeq([])
              score.play(shaft(pt), () => update({ liftHeard: true }))
            }}
          >
            <Relic kind={3} />
            {scanning ? t("Stop", "Parar") : t("Turn the key", "Girar a chave")}
          </button>
          <div className="floors">
            {words.map((word, j) => (
              <button
                key={j}
                disabled={scanning || !s.liftHeard}
                aria-pressed={!scanning && seq.includes(j)}
                className={cue === j ? "passing" : ""}
                onClick={() => {
                  const a = seq.length >= 3 ? [j] : [...seq, j]
                  setSeq(a)
                  fail(a.length === 3 && a.join() !== rests.join())
                  if (a.join() === rests.join()) put(v, true)
                }}
              >
                {word}
              </button>
            ))}
          </div>
          <div className="impression" role="status">
            {scanning
              ? score.caption
              : seq.length
                ? seq.map((j) => words[j]).join("　")
                : s.liftHeard
                  ? t("Touch the three silent words", "Toque as três palavras mudas")
                  : ""}
          </div>
          {miss}
        </div>
      )
    }
    if (i === 3)
      return (
        <div className="years">
          <span>
            1978
            <br />
            1974
            <br />
            1970
            <br />
            1967
          </span>
        </div>
      )
  }
  if (ch === 5) {
    if (i === 1 || i === 2)
      return (
        <>
          {i === 1 && (
            <button
              className="overture"
              onClick={() => {
                if (cue >= 0) return score.stop()
                score.play(
                  [3, 0, 1, 4, 5, 2].map((j) => seat(pt, j)),
                  () => put([63, 3, ...v.slice(2)]),
                )
              }}
            >
              {cue >= 0
                ? t("Let the table rest", "Deixar a mesa descansar")
                : t("When the table speaks", "Quando a mesa fala")}
            </button>
          )}
          <div className="supper">
            <div className="porcelain" aria-hidden="true">
              {cue >= 0 && <span key={cue}>{["o", "ó", "ô", "o", "ó", "ô"][cue]}</span>}
            </div>
            {cups.map((w, j) => (
              <button
                className={cue === j ? "lit" : ""}
                key={j}
                style={{
                  left: 50 + 40 * Math.sin((j * Math.PI) / 3) + "%",
                  top: 50 - 40 * Math.cos((j * Math.PI) / 3) + "%",
                }}
                aria-pressed={i === 1 ? !!(v[0] & (1 << j)) : seq.includes(j)}
                disabled={i === 2 && done}
                onClick={() => {
                  if (i === 1) {
                    score.play([seat(pt, j)], () => put([v[0] | (1 << j), j + 1, ...v.slice(2)]))
                    return
                  }
                  china(j)
                  const a = seq.length >= 3 ? [j] : [...seq, j]
                  setSeq(a)
                  if (a.length === 3 && a.join("") === "153" && v[0] === 63) put([v[0], v[1], 2, 6, 4], true)
                  else fail(a.length === 3)
                }}
              >
                {numerals[j]}
              </button>
            ))}
          </div>
          {i === 1 && caption}
          {i === 2 &&
            (done ? (
              ok
            ) : (
              <>
                {v[0] !== 63 && back(1, t("Hear all six voices", "Ouça as seis vozes"))}
                <div>{seq.map((j) => numerals[j]).join(" · ")}</div>
                {miss}
              </>
            ))}
        </>
      )
  }
  if (ch === 6) {
    if (i === 1) {
      const objects = pt ? ["Ferro", "Agulha", "Chave"] : ["Iron", "Needle", "Key"]
      return (
        <>
          {[6, 14, 22].map((n, j) => (
            <div className="record" key={j}>
              <time>{n}.00</time>
              {[names, objects].map((options, k) => (
                <button
                  key={k}
                  disabled={done}
                  onClick={() => {
                    foley("pencil")
                    const index = j * 2 + k
                    put(field(index, (v[index] + 1) % 4))
                  }}
                >
                  {options[v[j * 2 + k] - 1] || "—"}
                </button>
              ))}
            </div>
          ))}
        </>
      )
    }
    if (i === 2) {
      if (done) return ok
      return (
        <>
          <div className="cradle">
            <svg viewBox="0 0 400 48" aria-hidden="true" preserveAspectRatio="none">
              <path d="M2 2Q185 78 398 2" fill="none" stroke="currentColor" />
            </svg>
            {["I", "L", "M", "A"].map((letter) => (
              <button
                className="letter"
                key={letter}
                onClick={() => {
                  pluck(letter)
                  const a = seq.length >= 4 ? [letter.charCodeAt(0)] : [...seq, letter.charCodeAt(0)]
                  setSeq(a)
                  if (a.length === 4 && String.fromCharCode(...a) === "MALI" && v.join("") === "122331")
                    put(v, true)
                  else fail(a.length === 4)
                }}
              >
                {letter}
              </button>
            ))}
          </div>
          <div>{String.fromCharCode(...seq)}</div>
          {error && v.join("") !== "122331" && back(1, t("The shifts disagree", "Os turnos não conferem"))}
          {miss}
        </>
      )
    }
    if (i === 3)
      return (
        <>
          {(["names", "tape", "call"] as const).map((ending, j) => (
            <button
              className="verdict"
              key={ending}
              onClick={() => update({ ending })}
              disabled={j === 2 && !s.marks.every(Boolean)}
            >
              {
                [
                  t("File the register", "Protocolar o registro"),
                  t("Send the carbon to the radio station", "Enviar o carbono à rádio"),
                  s.marks.every(Boolean)
                    ? t("Call Marita as witness", "Chamar Marita como testemunha")
                    : t("Seven scraps of a signature", "Sete pedaços de uma assinatura") +
                      " · " +
                      s.marks.filter(Boolean).length +
                      "/7",
                ][j]
              }
            </button>
          ))}
          <p>{s.marks.map((b, j) => (b ? traces[j] : "·")).join("　")}</p>
        </>
      )
  }
  return null
}
