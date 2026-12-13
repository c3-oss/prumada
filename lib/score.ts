import { useCallback, useLayoutEffect, useRef, useState } from "react"
import { audible, readTape, silence } from "./audio"
import type { Save } from "./save"

export type Beat = {
  cue: number
  sound?: () => void
  voice?: string | number
  gap?: number
  caption?: string
}

export function useScore(s: Save, scene: string) {
  const [cue, setCue] = useState(-1)
  const [caption, write] = useState("")
  const session = useRef<AbortController | null>(null)
  const muted = !s.sound || !s.volume
  const stop = useCallback(() => {
    session.current?.abort()
    session.current = null
    silence()
    setCue(-1)
    write("")
  }, [])
  useLayoutEffect(() => {
    const hide = () => {
      if (document.hidden) stop()
    }
    document.addEventListener("visibilitychange", hide)
    return () => {
      document.removeEventListener("visibilitychange", hide)
      stop()
    }
  }, [scene, muted, s.language, stop])

  const play = useCallback(
    (beats: Beat[], finish?: () => void) => {
      stop()
      const sessionController = new AbortController()
      session.current = sessionController
      const { signal } = sessionController
      let timer = 0
      signal.addEventListener("abort", () => clearTimeout(timer), { once: true })
      async function step(i: number) {
        if (signal.aborted) return
        const beat = beats[i]
        if (!beat) {
          setCue(-1)
          finish?.()
          return
        }
        setCue(beat.cue)
        const text = beat.caption || ""
        write(s.captions || muted || !audible() ? text : "")
        beat.sound?.()
        let duration = 0
        if (beat.voice !== undefined) {
          if (audible()) {
            try {
              duration = await readTape(beat.voice, s.language === "pt-BR", signal)
            } catch {
              duration = 0
            }
            if (signal.aborted) return
          }
          if (!duration) {
            write(text)
            duration = Math.max(2000, text.length * 58)
          }
        }
        timer = window.setTimeout(() => void step(i + 1), duration + (beat.gap ?? 0))
      }
      void step(0)
    },
    [muted, s.captions, s.language, stop],
  )
  return { cue, caption, stop, play }
}

export type Score = ReturnType<typeof useScore>
