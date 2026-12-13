import { roads, gates, starts } from "./edition"
export type Note = {
  title: string
  body: string
  scene: number
  chapter: number
  art: boolean
  audio?: boolean
  x: number
  y: number
  page: number
  values: number[]
}
export function initial() {
  return {
    version: 2,
    language: "en",
    marks: Array<boolean>(7).fill(false),
    history: [] as number[][],
    key: false,
    drafts: Array.from({ length: 7 }, () => [] as number[]),
    chapter: 0,
    position: 0,
    unlocked: 0,

    hints: Array<number>(7).fill(0),
    controls: starts.map((row) => [...row]),
    notes: [] as Note[],
    page: 0,
    volume: 0.55,
    sound: true,
    captions: false,
    liftHeard: false,
    liftHints: 0,
    lidHeard: false,
    ending: "",
    positions: Array<number>(7).fill(0),
  }
}
export type Save = ReturnType<typeof initial>
export const available = (unlocked: number, c: number) => (unlocked > c ? roads[c].length : gates[c])
export function valid(s: Save) {
  const range = (n: number, m: number) => Number.isInteger(n) && n >= 0 && n <= m
  const controls = (a: number[], i: number) =>
    Array.isArray(a) &&
    a.length === starts[i].length &&
    a.every((v, j) =>
      range(
        v,
        [[], [4, 4, 4, 7], [3, 7, 3, 3, 3], [1, 1, 1], [8, 5, 3], [63, 6, 6, 6, 6], [3, 3, 3, 3, 3, 3]][i][j],
      ),
    ) &&
    (i !== 4 || a[0] + a[1] + a[2] === 8)
  return (
    s &&
    s.version === 2 &&
    (s.language === undefined || ["en", "pt-BR"].includes(s.language)) &&
    Array.isArray(s.marks) &&
    s.marks.length === 7 &&
    s.marks.every((v) => typeof v === "boolean") &&
    Array.isArray(s.history) &&
    s.history.every((v) => controls(v, 4)) &&
    Array.isArray(s.drafts) &&
    s.drafts.length === 7 &&
    s.drafts.every((row) => Array.isArray(row) && row.length <= 4 && row.every((n) => range(n, 90))) &&
    typeof s.key === "boolean" &&
    range(s.chapter, 6) &&
    range(s.unlocked, 7) &&
    s.chapter <= s.unlocked &&
    Number.isFinite(s.position) &&
    s.position >= 0 &&
    s.position <= available(s.unlocked, s.chapter) &&
    Array.isArray(s.positions) &&
    s.positions.length === 7 &&
    s.positions.every((n, i) => Number.isFinite(n) && n >= 0 && n <= available(s.unlocked, i)) &&
    Array.isArray(s.notes) &&
    s.notes.every(
      (n) =>
        n &&
        range(n.chapter, 6) &&
        n.chapter <= s.unlocked &&
        range(n.scene, available(s.unlocked, n.chapter)) &&
        typeof n.title === "string" &&
        typeof n.body === "string" &&
        range(n.page, 999) &&
        range(n.x, 100) &&
        range(n.y, 100) &&
        typeof n.art === "boolean" &&
        (n.audio === undefined || typeof n.audio === "boolean") &&
        controls(n.values, n.chapter),
    ) &&
    (s.liftHints === undefined || range(s.liftHints, 3)) &&
    range(s.page, 999) &&
    Array.isArray(s.hints) &&
    s.hints.length === 7 &&
    s.hints.every((n) => range(n, 3)) &&
    Array.isArray(s.controls) &&
    s.controls.length === 7 &&
    s.controls.every(controls) &&
    typeof s.sound === "boolean" &&
    [s.captions, s.liftHeard, s.lidHeard].every((v) => v === undefined || typeof v === "boolean") &&
    Number.isFinite(s.volume) &&
    s.volume >= 0 &&
    s.volume <= 1 &&
    ["", "names", "tape", "call"].includes(s.ending) &&
    (!s.ending || (s.unlocked === 7 && s.chapter === 6))
  )
}
let db: Promise<IDBDatabase>
export async function archive(data?: Save) {
  db ??= new Promise((ok, no) => {
    const r = indexedDB.open("prumada-edition-2", 1)
    r.onupgradeneeded = () => r.result.createObjectStore("book")
    r.onsuccess = () => ok(r.result)
    r.onerror = () => no(r.error)
  })
  const base = await db
  return new Promise<Save | undefined>((ok, no) => {
    const tx = base.transaction("book", data ? "readwrite" : "readonly"),
      store = tx.objectStore("book")
    const req = data ? store.put(data, "last") : store.get("last")
    tx.oncomplete = () => ok(data || req.result)
    tx.onabort = () => no(tx.error)
  })
}

const journal = "prumada.2.pending"
let revision = 0

export async function restore() {
  let pending: Save | undefined
  try {
    pending = JSON.parse(localStorage.getItem(journal) || "null")
  } catch {
    return archive()
  }
  return pending && valid(pending) ? pending : archive()
}

export async function persist(data: Save) {
  const id = ++revision
  // A navigation can abort the IndexedDB transaction before it commits.
  try {
    localStorage.setItem(journal, JSON.stringify(data))
  } catch {
    await archive(data)
    return
  }
  await archive(data)
  if (id === revision) localStorage.removeItem(journal)
}
