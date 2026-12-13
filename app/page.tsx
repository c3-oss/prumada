"use client"
import { Act } from "@/components/act"
import { edition, roads, gates, traces, liftHints } from "@/lib/edition"
import { Print } from "@/components/print"
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { Tower } from "@/components/tower"
import { available, persist, restore, initial, valid, type Save, type Note } from "@/lib/save"
import { useMotion } from "@/lib/motion"
import { arrival, foley, listen, tone } from "@/lib/audio"
import { useScore } from "@/lib/score"
import { heard, poem, replay } from "@/lib/passages"
import { receivers } from "@/lib/voices"
import { Interlude, Radio } from "@/components/verse"

const roman = ["I", "II", "III", "IV", "V", "VI", "VII"]
function Glyph({ kind }: { kind: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      aria-hidden="true"
    >
      {kind === "sound" ? (
        <path d="M2 10h4l5-5v14l-5-5H2zM15 8q4 4 0 8M18 4q8 8 0 16" />
      ) : kind === "silent" ? (
        <path d="M2 10h4l5-5v14l-5-5H2zM15 9l6 6m0-6-6 6" />
      ) : kind === "book" ? (
        <path d="M4 3h16v18H4zM8 3v18m3-13h6m-6 4h5" />
      ) : kind === "menu" ? (
        <path d="M2 6h20M2 12h20M2 18h20" />
      ) : (
        <path d="M2 12h19m-8-8 8 8-8 8" />
      )}
    </svg>
  )
}
export default function Game() {
  const [s, save] = useState(initial),
    [ready, loaded] = useState(false),
    [exists, mark] = useState(false),
    [cover, home] = useState(true),
    [panel, show] = useState(""),
    [message, tell] = useState(""),
    [slip, setSlip] = useState(-1),
    [error, fail] = useState(false),
    [size, resize] = useState([1200, 800])
  const prologue = useRef(false)
  const pt = s.language === "pt-BR"
  const story = edition(pt)
  const t = (a: string, b: string) => (pt ? b : a)
  const rooms = story[s.chapter].pages.map((_, j) => story[s.chapter].title + " · " + (j + 1))
  useEffect(() => {
    document.documentElement.lang = pt ? "pt-BR" : "en"
    document.title = pt ? "PRUMADA — Um mistério em sete capítulos" : "PRUMADA — A spatial mystery"
  }, [pt])
  function language() {
    try {
      localStorage.setItem("prumada.language", pt ? "en" : "pt-BR")
    } catch {}
    update({ language: pt ? "en" : "pt-BR" })
  }
  const switcher = (
    <button
      className="locale"
      onClick={language}
      aria-label={pt ? "Switch to English" : "Mudar para português do Brasil"}
    >
      {pt ? "EN" : "PT-BR"}
    </button>
  )

  const map = useRef<HTMLDivElement>(null)
  const upload = useRef<HTMLInputElement>(null),
    walk = useRef<HTMLDivElement>(null),
    overlay = useRef<HTMLDialogElement>(null),
    selection = useRef("")
  const ch = s.chapter,
    chapter = story[ch],
    open = available(s.unlocked, ch)
  const update = (data: Partial<Save>) => save((old) => ({ ...old, ...data }))
  const [width, height] = size
  const done = s.unlocked > ch
  const road = ch === 2 ? ["DDD", "DLD", "DDD", "DRD"][s.controls[2][0]] : roads[ch]
  const [extent, measure] = useState([800, 650])
  const dx = Math.max(width * 0.88, extent[0]),
    dy = Math.max(height * 0.86, extent[1])
  const coords = [[0, 0]]
  for (const d of road) {
    const [x, y] = coords[coords.length - 1]
    coords.push([x + (d === "R" ? dx : d === "L" ? -dx : 0), y + (d === "D" ? dy : d === "U" ? -dy : 0)])
  }
  useLayoutEffect(() => {
    const root = map.current
    if (!root) return
    function layout() {
      if (!root) return
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(".room"))
      let x = 0,
        y = 0
      root.querySelectorAll<HTMLElement>(".corridor").forEach((path, j) => {
        const vertical = path.classList.contains("vertical"),
          axis = vertical ? "offsetHeight" : "offsetWidth"
        const span = path.querySelector("span")!
        const length = Math.max(nodes[j][axis], nodes[j + 1][axis]) + span.offsetWidth + 160
        if (vertical) y = Math.max(y, length)
        else x = Math.max(x, length)
      })
      measure((old) => (old[0] === x && old[1] === y ? old : [x, y]))
    }
    const observer = new ResizeObserver(layout)
    root.querySelectorAll(".room,.corridor span").forEach((el) => observer.observe(el))
    layout()
    return () => observer.disconnect()
  }, [cover, ch, open, pt, s.ending, road, width, height])
  function commit(n: number, chapter = ch) {
    save((old) =>
      old.position === n && old.chapter === chapter
        ? old
        : { ...old, position: n, chapter, positions: old.positions.map((v, i) => (i === chapter ? n : v)) },
    )
  }
  const camera = useMotion(map, walk, ch, s.position, open, coords, !cover && !s.ending, !!panel, commit)
  const r = Math.min(camera.room, open),
    p = s.position
  const score = useScore(s, [cover, panel, ch, r, s.ending, s.page].join("/"))
  const play = score.play
  useEffect(() => {
    if (!cover && prologue.current) {
      prologue.current = false
      arrival()
    }
  }, [cover, exists, ch, r])
  useEffect(() => {
    if (cover || panel || !s.ending) return
    const id = 9 + ["names", "tape", "call"].indexOf(s.ending)
    play([
      { cue: 0, gap: 950 },
      { cue: 1, voice: id, caption: receivers[id][+pt] },
    ])
  }, [s.ending, cover, panel, pt, play])
  function move(n: number) {
    camera.seek(Math.max(0, Math.min(n, open)))
  }
  function go(c: number, n: number) {
    show("")
    home(false)
    camera.reset(n)
    commit(n, c)
  }
  function next() {
    move(Math.min(open, Math.floor(camera.state.current.x + 0.001) + 1))
  }
  useEffect(() => {
    restore()
      .then((data) => {
        if (data && valid(data)) {
          save({ ...initial(), ...data })
          mark(true)
        } else if (data) fail(true)
        else if (localStorage.getItem("prumada.language") === "pt-BR") update({ language: "pt-BR" })
      })
      .catch(() => fail(true))
      .finally(() => loaded(true))
    const refresh = () => resize([window.innerWidth, window.innerHeight])
    refresh()
    window.addEventListener("resize", refresh)
    function select() {
      if (walk.current?.contains(document.getSelection()?.anchorNode ?? null))
        selection.current = document.getSelection()?.toString() || ""
    }
    document.addEventListener("selectionchange", select)
    return () => {
      window.removeEventListener("resize", refresh)
      document.removeEventListener("selectionchange", select)
    }
  }, [])
  useLayoutEffect(() => {
    if (ready && exists) {
      persist(s).catch(() => fail(true))
    }
  }, [s, ready, exists])
  useEffect(() => {
    selection.current = ""
  }, [r, ch, cover])
  useEffect(() => {
    if (panel) overlay.current?.showModal()
    else overlay.current?.close()
  }, [panel])
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        panel ||
        cover ||
        s.ending ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return
      if (e.key === "Escape") show("Index")
      if (e.key.toLowerCase() === "n" && !e.metaKey && !e.ctrlKey) show("Notebook")
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) {
        e.preventDefault()
        next()
      }
      if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault()
        move(Math.ceil(camera.state.current.x - 0.001) - 1)
      }
    }
    window.addEventListener("keydown", keys)
    return () => window.removeEventListener("keydown", keys)
  })
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => tell(""), 3400)
    return () => clearTimeout(t)
  }, [message])
  function start(reset = false) {
    if (
      reset &&
      exists &&
      !confirm(
        pt
          ? "Substituir esta partida e seu caderno? Exporte uma cópia antes se quiser guardá-la."
          : "Replace this investigation, including your notebook? Export a copy first if you want to keep it.",
      )
    )
      return
    prologue.current = reset || !exists
    tell("")
    if (reset) save({ ...initial(), language: s.language, sound: s.sound, volume: s.volume, captions: s.captions })
    mark(true)
    home(false)
    show("")
    listen(s.sound ? s.volume : 0)
  }
  function sound() {
    const enable = !s.sound || !s.volume
    const volume = s.volume || 0.55
    listen(enable ? volume : 0)
    update({ sound: enable, volume })
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: "application/json" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "Vespera-" + roman[ch] + ".prumada"
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 3000)
  }
  async function load(file?: File) {
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!valid(data)) throw Error()
      if (
        exists &&
        !confirm(
          pt
            ? "Substituir esta partida pela cópia importada?"
            : "Replace this investigation with the imported copy?",
        )
      )
        return
      save({ ...initial(), ...data })
      mark(true)
      show("")
      home(true)
      listen(0)
      tell(pt ? "Partida restaurada." : "Investigation restored.")
    } catch {
      tell(
        pt
          ? "Arquivo inválido. Sua partida foi preservada."
          : "Could not read this file. Your investigation is unchanged.",
      )
    }
  }
  function changeNote(i: number, values: Partial<Note>) {
    update({ notes: s.notes.map((n, j) => (i === j ? { ...n, ...values } : n)) })
  }
  function clip(body: string, art = false, blank = false) {
    const i = s.notes.filter((n) => n.page === s.page).length
    update({
      notes: [
        ...s.notes,
        {
          page: s.page,
          x: (i % 2) * 49,
          y: Math.min(76, Math.floor(i / 2) * 36),
          chapter: ch,
          scene: r,
          body,
          title: blank ? "" : roman[ch] + " / " + rooms[r],
          art,
          values: s.controls[ch],
          audio: !blank && !selection.current.trim() && heard(s, r) && score.cue < 0,
        },
      ],
    })
    show("Notebook")
  }
  function slide(e: PointerEvent<HTMLElement>, i: number) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const rect = e.currentTarget.closest(".desk")!.getBoundingClientRect()
    changeNote(i, {
      x: Math.max(
        0,
        Math.min(
          66,
          Math.round(
            (100 * (e.clientX - rect.left + e.currentTarget.closest(".desk")!.scrollLeft - 75)) / rect.width,
          ),
        ),
      ),
      y: Math.max(
        0,
        Math.min(
          75,
          Math.round(
            (100 * (e.clientY - rect.top + e.currentTarget.closest(".desk")!.scrollTop - 16)) / rect.height,
          ),
        ),
      ),
    })
  }
  function render(i: number) {
    const active = i === r && !panel,
      final = i === road.length
    const isMark = i === [0, 1, 2, 2, 1, 0, 1][ch]
    const body = chapter.pages[i]
    const lift = ch === 4 && i === 2 && s.key
    const hint = lift ? s.liftHints : s.hints[ch]
    return (
      <article
        key={ch + "-" + i}
        style={{ left: coords[i][0], top: coords[i][1] }}
        inert={i !== r}
        data-room={i}
        className={"room room" + i + (i === r ? " active" : "")}
      >
        <div className="scrollText">
          {i === 0 && (
            <>
              <div className="chapterNumber">
                {roman[ch]}　·　{chapter.time}
              </div>
              <h1>{chapter.title}</h1>
              {[0, 2, 5].includes(ch) && <Print ch={ch} />}
            </>
          )}

          {ch === 5 && final && <Radio score={score} active={active} pt={pt} />}
          <Interlude chapter={ch} room={i} pt={pt} />
          {body.split("\n\n").map((line, j) => (
            <p key={j} className={final && j === 1 ? "ticket" : ""}>
              {line}
            </p>
          ))}
          {i === 0 && (
            <>
              <button
                className="small receiver"
                onClick={() =>
                  active && score.cue >= 0
                    ? score.stop()
                    : play([{ cue: 0, voice: ch, caption: receivers[ch][+pt] }])
                }
              >
                ∿　{active && score.cue >= 0 ? t("Hang up", "Desligar") : t("Listen", "Ouvir")}
              </button>
              {active && score.caption && (
                <p role="status" className="caption">
                  {score.caption}
                </p>
              )}
            </>
          )}
          <section className="act">
            <Act score={score} active={active} s={s} update={update} i={i} go={move} />
          </section>
          {ch === 6 && i === 1 && (
            <div className="dossier">
              {[0, 1, 2, 3, 5].map((c) => (
                <button className="small" key={c} onClick={() => go(c, roads[c].length)}>
                  {roman[c]}　{story[c].title} ↗
                </button>
              ))}
              {s.notes
                .filter((n) => n.body.trim())
                .slice(-3)
                .map((n, j) => (
                  <button key={j} onClick={() => go(n.chapter, n.scene)}>
                    {n.body.slice(0, 58)}…
                  </button>
                ))}
            </div>
          )}
          {isMark && (
            <button
              className="scrap"
              title={t("Keep the torn corner", "Guardar a ponta rasgada")}
              onClick={() => {
                update({ marks: s.marks.map((b, j) => b || j === ch) })
                foley("fold")
              }}
            >
              {s.marks[ch] ? traces[ch] : "◩"}
            </button>
          )}
          {i === (ch === 4 && !s.key ? 1 : gates[ch]) && !done && (
            <>
              {(lift ? liftHints(pt) : chapter.hints).slice(0, hint).map((h) => (
                <p className="caption" key={h}>
                  {h}
                </p>
              ))}
              {hint < 3 && (
                <button
                  className="small"
                  onClick={() =>
                    update(
                      lift ? { liftHints: hint + 1 } : { hints: s.hints.map((h, j) => (j === ch ? h + 1 : h)) },
                    )
                  }
                >
                  {t("Hint", "Dica")} {hint + 1}/3
                </button>
              )}
            </>
          )}
          {final && ch < 6 && (
            <button className="primary" onClick={() => go(ch + 1, 0)}>
              {t("Descend", "Descer")}　{roman[ch + 1]} ↓
            </button>
          )}
          <div className="row">
            <button
              className="small snip"
              aria-label={t("Clip text", "Recortar texto")}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                clip(
                  selection.current.trim() ||
                    [
                      body,
                      map.current?.querySelector<HTMLElement>(".active .interlude")?.getAttribute("aria-label"),
                      map.current?.querySelector<HTMLElement>(".active .act")?.innerText,
                      i === 0 || (ch === 5 && final) ? score.caption : "",
                    ]
                      .filter(Boolean)
                      .join("\n"),
                )
                selection.current = ""
              }}
            >
              ✂{heard(s, i) && score.cue < 0 ? " ∿" : ""}
            </button>
            {i < open && (
              <button className="small thread" aria-label={t("Follow the line", "Seguir a linha")} onClick={next}>
                <span />
              </button>
            )}
          </div>
        </div>
      </article>
    )
  }
  return (
    <main data-ch={ch} data-ending={s.ending} className={cover ? "cover" : s.ending ? "finish" : "game"}>
      <input
        type="file"
        hidden
        ref={upload}
        accept=".prumada"
        onChange={(e) => {
          void load(e.target.files?.[0])
          e.target.value = ""
        }}
      />
      <header>
        <button onClick={() => show("Index")} aria-label={pt ? "Índice" : "Index"}>
          {cover ? (
            <span className="address">Edifício Véspera</span>
          ) : (
            <>
              {roman[ch]}　{chapter.place}
            </>
          )}
        </button>
        <div>
          {!cover && (
            <button aria-label={pt ? "Caderno" : "Notebook"} onClick={() => show("Notebook")}>
              <Glyph kind="book" />
            </button>
          )}
          {cover && switcher}
          <button onClick={sound} aria-label={pt ? "Alternar som" : "Toggle sound"}>
            <Glyph kind={s.sound && s.volume ? "sound" : "silent"} />
          </button>
        </div>
      </header>
      {cover ? (
        <>
          <Tower />
          <section className="intro">
            <div className="dateline">São Paulo　·　1978</div>
            <h1>Prumada</h1>
            <p>
              {pt ? "Na véspera da demolição," : <>On the night before the demolition,</>}
              <br />
              {pt ? "alguém bateu três vezes na tampa" : <>someone knocked three times on the lid</>}
              <br className="wide" />
              {pt ? " da caixa-d’água." : <> of the water tank.</>}
            </p>
            <p>
              <em>{pt ? "Você estava de pé sobre ela." : <>You were standing on it.</>}</em>
            </p>
            <button className="primary opening" disabled={!ready} onClick={() => start()}>
              {pt ? (exists ? "Continuar" : "Começar") : exists ? "Continue" : "Begin"} <Glyph kind="arrow" />
            </button>
          </section>
        </>
      ) : s.ending ? (
        <section className="final">
          <div className="kicker">{pt ? "06.00　/　A rua" : <>06.00　/　The street</>}</div>
          <Tower />
          <h1>
            {s.ending === "names"
              ? t("An address", "Um endereço")
              : s.ending === "tape"
                ? t("Open circuit", "Circuito aberto")
                : t("The witness", "A testemunha")}
          </h1>
          <p>
            {s.ending === "names"
              ? t(
                  "The foreman reads the names. He finds his father’s. At dawn he folds the form into his pocket and takes the key out of the machine. For one more day, the building has tenants.",
                  "O encarregado lê os nomes. Encontra o do pai. Ao amanhecer, dobra a folha no bolso e tira a chave da máquina. Por mais um dia, o prédio tem moradores.",
                )
              : s.ending === "tape"
                ? t(
                    "At six the tower comes down. For another twenty minutes the dust speaks on every radio in the city. Somebody at the station has put the last eight hours on a loop.",
                    "Às seis a torre vem abaixo. Por mais vinte minutos a poeira fala em todos os rádios da cidade. Alguém na emissora pôs as últimas oito horas em repetição.",
                  )
                : t(
                    "You lay the seven torn corners together. Marita signs in green thread. Your mother’s handwriting travels up the façade and every room opens at once. For the first time all three families sit down together.",
                    "Você reúne os sete cantos rasgados. Marita assina com linha verde. A letra da sua mãe sobe pela fachada e todos os quartos se abrem ao mesmo tempo. Pela primeira vez as três famílias se sentam juntas.",
                  )}
          </p>
          {!panel && score.caption && (
            <p className="lastVoice" role="status">
              {score.caption}
            </p>
          )}
          <div className="seal">{pt ? "PRUMADA　/　FIM" : <>PRUMADA　/　END</>}</div>
          <button
            className="small"
            onClick={() => {
              update({ ending: "" })
              move(3)
            }}
          >
            {pt ? "Voltar à última decisão" : <>Return to the last decision</>}
          </button>
        </section>
      ) : (
        <>
          <div ref={walk} className="world">
            <canvas className="scenery" aria-hidden="true" />
            <div className="map" ref={map}>
              {coords.slice(0, open).map(([x, y], i) => {
                const [xx, yy] = coords[i + 1],
                  v = yy !== y
                return (
                  <div
                    key={i}
                    data-path={i}
                    className={"corridor" + (v ? " vertical" : "") + (ch === 0 && i === 2 ? " rungs" : "")}
                    style={{ left: (x + xx) / 2, top: (y + yy) / 2, width: v ? dy : dx }}
                  >
                    <span>
                      {chapter.lines[i].split(" ").map((word, j, all) => (
                        <b key={j} data-at={(j + 0.5) / all.length}>
                          {word}
                          {j < all.length - 1 ? " " : ""}
                        </b>
                      ))}
                    </span>
                  </div>
                )
              })}
              {coords.map((_, i) => (i <= open ? render(i) : null))}
            </div>
          </div>
          <footer>
            <button
              aria-label={pt ? "Voltar" : "Back"}
              disabled={!p}
              onClick={() => move(Math.ceil(camera.state.current.x - 0.001) - 1)}
            >
              ←
            </button>
            <div className="track">
              {rooms.map((name, i) => (
                <button
                  key={name}
                  title={name}
                  aria-label={name}
                  disabled={i > open}
                  aria-current={i === r}
                  onClick={() => move(i)}
                >
                  <i />
                </button>
              ))}
            </div>
            <button aria-label={pt ? "Avançar" : "Forward"} disabled={p >= open} onClick={next}>
              →
            </button>
          </footer>
        </>
      )}
      {error && (
        <button className="warning" onClick={download}>
          {pt ? "Salvamento local indisponível · exportar agora" : <>Local save unavailable · export now</>}
        </button>
      )}
      <dialog ref={overlay} onCancel={() => show("")} className={panel === "Notebook" ? "notebook" : ""}>
        <div className="row">
          <h2>{pt ? (panel === "Index" ? "Índice" : "Caderno") : panel}</h2>
          {switcher}
          <button className="small" onClick={() => show("")}>
            {pt ? "Fechar ×" : <>Close ×</>}
          </button>
        </div>
        {panel === "Index" ? (
          <>
            <p>
              {pt ? (
                "Role para caminhar, arraste ou use as setas. Recorte uma seleção ou a passagem inteira. O progresso fica salvo neste aparelho. Procure os sete cantos rasgados ◩. Há pistas no som. No mudo, elas aparecem em palavras."
              ) : (
                <>
                  Scroll along the line, drag the paper or use the arrows. Clip selected text or a whole passage.
                  Your notebook is yours alone. Progress saves on this device. Look for seven torn corners ◩. Some
                  clues are sounds. On mute, they appear as words.
                </>
              )}
            </p>
            {exists &&
              !cover &&
              story.map((c, i) => (
                <button
                  className="directory"
                  key={i}
                  disabled={i > s.unlocked}
                  onClick={() => {
                    update({ ending: "" })
                    go(i, s.positions[i])
                  }}
                >
                  {roman[i]}　{i <= s.unlocked ? c.title : "—"}
                </button>
              ))}
            <label>
              Volume{" "}
              <input
                type="range"
                min="0"
                max="1"
                step=".05"
                value={s.volume}
                onChange={(e) => {
                  update({ volume: +e.target.value, sound: true })
                  listen(+e.target.value)
                  tone(220)
                }}
              />
            </label>
            <label className="subtitles">
              <input
                type="checkbox"
                checked={s.captions}
                onChange={(e) => update({ captions: e.target.checked })}
              />
              {t("Read the sounds and voices", "Ler os sons e as vozes")}
            </label>
            <div className="actions">
              {exists && <button onClick={download}>{pt ? "Exportar partida" : <>Export save</>}</button>}
              <button onClick={() => upload.current?.click()}>{pt ? "Importar partida" : <>Import save</>}</button>
              {!cover && (
                <button
                  onClick={() => {
                    home(true)
                    listen(0)
                    show("")
                  }}
                >
                  {pt ? "Tela inicial" : <>Title screen</>}
                </button>
              )}
              <button onClick={() => start(true)} disabled={!ready}>
                {pt ? "Novo jogo" : <>New game</>}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="row">
              <button disabled={!s.page} onClick={() => update({ page: s.page - 1 })}>
                ←
              </button>
              {pt ? "Folha " : <>Sheet </>}
              {s.page + 1}
              <button disabled={s.page >= 999} onClick={() => update({ page: s.page + 1 })}>
                →
              </button>
              <button onClick={() => clip("", false, true)}>{pt ? "Escrever" : <>Write</>}</button>
            </div>
            {s.marks.some(Boolean) && (
              <aside className="marginNote">
                {t("In another hand", "Em outra letra")}　{s.marks.map((b, i) => (b ? traces[i] : "")).join("　")}
              </aside>
            )}
            <div className="desk">
              {!s.notes.some((n) => n.page === s.page) && (
                <p>
                  {pt ? (
                    "Recorte uma passagem ou escreva. A tesoura com ∿ também guarda o som que você acabou de ouvir."
                  ) : (
                    <>Clip a passage or write. Scissors marked ∿ also keep the sound you just heard.</>
                  )}{" "}
                  {width > 650
                    ? pt
                      ? "Arraste os recortes pela borda para comparar as pistas."
                      : "Drag a slip by its numbered edge to compare evidence."
                    : pt
                      ? "Role pelos recortes ou vire a folha."
                      : "Scroll through your slips or turn the sheet."}
                </p>
              )}
              {s.notes.map(
                (n, i) =>
                  n.page === s.page && (
                    <section key={i} className="slip" style={{ left: n.x + "%", top: n.y + "%" }}>
                      <div
                        className="handle"
                        onPointerDown={(e) => {
                          if (width > 650) e.currentTarget.setPointerCapture(e.pointerId)
                        }}
                        onPointerMove={(e) => slide(e, i)}
                      >
                        ⠿　{n.title || (pt ? "Nota " : "Note ") + (i + 1)}
                      </div>

                      <textarea
                        aria-label={(pt ? "Nota " : "Note ") + (i + 1)}
                        value={n.body}
                        onChange={(e) => changeNote(i, { body: e.target.value })}
                      />
                      {slip === i && (score.caption || (score.cue >= 0 && n.chapter === 4)) && (
                        <div className="marginNote" role="status">
                          {score.caption || poem(pt)[score.cue]}
                        </div>
                      )}
                      <div className="row">
                        <button
                          onClick={() => {
                            update({ ending: "" })
                            if (n.chapter === 2 && n.scene === 2)
                              update({
                                controls: s.controls.map((row, j) =>
                                  j === 2 ? [n.values[0], ...row.slice(1)] : row,
                                ),
                              })
                            go(n.chapter, n.scene)
                          }}
                        >
                          {pt ? "Origem ↗" : <>Source ↗</>}
                        </button>
                        {n.audio && (
                          <button
                            className="replay"
                            onClick={() => {
                              if (slip === i && score.cue >= 0) return score.stop()
                              setSlip(i)
                              play(replay(pt, n))
                            }}
                          >
                            ∿　{slip === i && score.cue >= 0 ? t("Stop", "Parar") : t("Listen", "Ouvir")}
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm(pt ? "Excluir este recorte?" : "Remove this slip?")) {
                              score.stop()
                              setSlip(-1)
                              update({ notes: s.notes.filter((_, j) => j !== i) })
                            }
                          }}
                        >
                          {pt ? "Excluir" : <>Delete</>}
                        </button>
                      </div>
                    </section>
                  ),
              )}
            </div>
          </>
        )}
        {message && <p role="status">{message}</p>}
      </dialog>
      {message && !panel && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
    </main>
  )
}
