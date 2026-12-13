import { execFileSync } from "node:child_process"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { receivers, calls, cups } from "../lib/voices.ts"

const cast = ["Flo", "Reed", "Grandma", "Sandy", "Grandpa", "Eddy", "Shelley", "Rocko"]
const roles = [2, 3, 5, 4, 7, 6, 0, 1, 6, 4, 1, 6, 0, 1, 2, 2, 0, 1, 2, 0, 1]
const tempo = [158, 144, 153, 151, 153, 139, 168, 146]
const temp = mkdtempSync(join(tmpdir(), "prumada-"))
const take = join(temp, "take.aiff")

try {
  for (const [language, locale] of ["English (US)", "Portuguese (Brazil)"].entries()) {
    for (const [i, pair] of [...receivers, ...calls, ...cups].entries()) {
      const actor = roles[i]
      const line = i - receivers.length
      const name = line < 0 ? i : "line" + line
      const voice = cast[actor] + " (" + locale + ")"
      const path = "public/sound/" + (language ? "pt-" : "") + name + ".mp3"
      execFileSync("say", [
        "-v",
        voice,
        "-r",
        String(tempo[actor]),
        "-o",
        take,
        pair[language].replaceAll("…", ""),
      ])
      const colour =
        line >= 3
          ? "highpass=f=120,lowpass=f=6700,aecho=0.86:0.78:53:0.12"
          : [8, 11].includes(i)
            ? "highpass=f=175,lowpass=f=5100,aecho=0.8:0.78:137|319:0.29|0.16"
            : "highpass=f=320,lowpass=f=3350,acompressor=threshold=0.1:ratio=3:attack=6"
      execFileSync("ffmpeg", [
        "-v",
        "error",
        "-y",
        "-i",
        take,
        "-af",
        colour + ",loudnorm=I=-18:TP=-2:LRA=8",
        "-ar",
        "24000",
        "-ac",
        "1",
        "-b:a",
        "64k",
        path,
      ])
    }
  }
} finally {
  rmSync(temp, { recursive: true })
}
