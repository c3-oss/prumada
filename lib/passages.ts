import { bell, china, foley, knock, occupation } from "./audio"
import { calls, cups } from "./voices"
import type { Note, Save } from "./save"
import type { Beat } from "./score"

export const numerals = ["I", "II", "III", "IV", "V", "VI"]
export const materials = (pt: boolean) => (pt ? ["Ferro", "Tábua", "Cano"] : ["Iron", "Wood", "Pipe"])
export const poem = (pt: boolean) =>
  (pt ? "minha mãe diz que ninguém aqui dorme" : "my mother says that nobody here sleeps").split(" ")
export const rests = [1, 4, 6]

export function lid(pt: boolean): Beat[] {
  return [1, 0, 2].map((n, j) => ({
    cue: j,
    sound: () => knock(n),
    gap: [670, 1050, 720][j],
    caption: materials(pt)[n],
  }))
}

export function phone(pt: boolean, j: number): Beat[] {
  const sounds = pt
    ? ["Uma agulha fura uma lata.", "Chaves tilintam num bolso.", "O vapor assobia no linho."]
    : ["A needle pricks tin.", "Keys jingle in a pocket.", "Steam hisses through linen."]
  return [
    { cue: 0, sound: () => occupation(j), gap: 1540, caption: sounds[j] },
    { cue: 1, voice: "line" + j, caption: sounds[j] + " “" + calls[j][+pt] + "”" },
  ]
}

export function seat(pt: boolean, j: number): Beat {
  return {
    cue: j,
    voice: "line" + (j + 3),
    gap: 330,
    sound: () => china(j),
    caption: numerals[j] + "　" + cups[j][+pt],
  }
}

export function shaft(pt: boolean): Beat[] {
  const bellName = pt ? "sino" : "bell",
    restName = pt ? "silêncio" : "silence"
  return [
    { cue: 7, sound: () => foley("turn"), gap: 1150 },
    ...poem(pt).map((word, j) => ({
      cue: j,
      gap: 940,
      sound: rests.includes(j) ? undefined : () => bell(j),
      caption: word + " · " + (rests.includes(j) ? restName : bellName),
    })),
  ]
}

export function heard(s: Save, scene: number) {
  const [first, second] = s.controls[s.chapter]
  switch (s.chapter) {
    case 0:
      return scene === 1 && s.lidHeard
    case 2:
      return scene === 2 && !!(second & (1 << ((first || 2) - 1)))
    case 4:
      return scene === 2 && s.liftHeard
    case 5:
      return scene === 1 && !!second
    default:
      return false
  }
}

export function replay(pt: boolean, note: Note): Beat[] {
  switch (note.chapter) {
    case 0:
      return lid(pt)
    case 2:
      return phone(pt, (note.values[0] || 2) - 1)
    case 4:
      return shaft(pt)
    case 5:
      return [seat(pt, (note.values[1] || 1) - 1)]
    default:
      return []
  }
}
