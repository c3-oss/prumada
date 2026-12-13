import { flushSync } from "react-dom"
import { useLayoutEffect, useRef, useState, type RefObject } from "react"
import { footsteps, locationSound } from "./audio"
import { landscape } from "./landscape"

export function useMotion(
  map: RefObject<HTMLDivElement | null>,
  walk: RefObject<HTMLDivElement | null>,
  ch: number,
  start: number,
  limit: number,
  coords: number[][],
  running: boolean,
  paused: boolean,
  commit: (p: number) => void,
) {
  const [room, setRoom] = useState(Math.round(start))
  const live = useRef({ ch, start, limit, coords, paused, commit })
  const state = useRef({ x: start, target: start, dx: 0, time: 0, local: 0 })
  const reset = (x: number) => {
    Object.assign(state.current, { x, target: x, dx: 0, time: 0, local: 0 })
    setRoom(Math.round(x))
  }
  useLayoutEffect(() => {
    live.current = { ch, start, limit, coords, paused, commit }
  })
  useLayoutEffect(() => {
    if (paused && running) live.current.commit(state.current.x)
  }, [paused, running])
  useLayoutEffect(() => {
    if (!running || !walk.current || !map.current) return
    const world = walk.current,
      plane = map.current,
      m = state.current
    reset(live.current.start)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const paint = landscape(world.querySelector("canvas")!, ch)
    let lastStatic = -1,
      lastWidth = -1,
      lastHeight = -1,
      lastPaint = 0,
      prevLocal = 0,
      frame = 0,
      prev = 0,
      lastDraw = 0,
      t = 0,
      active = Math.round(m.x),
      lastAudio = 0
    function steer(delta: number) {
      const now = performance.now()
      if (delta * (m.target - m.x) < 0) m.target = m.x
      m.target = Math.max(0, Math.min(live.current.limit, m.target + delta))
      m.time = now
    }
    let inside = false,
      lastWheel = 0,
      dir = 0
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || live.current.paused) return
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      const d = (horiz ? e.deltaX : e.deltaY) * [1, 22, world.clientHeight][e.deltaMode]
      if (!d) return
      const box = (e.target as Element).closest(".scrollText")
      if (e.timeStamp - lastWheel > 115 || d * dir < 0) inside = false
      lastWheel = e.timeStamp
      dir = d
      if (
        !horiz &&
        box &&
        Math.abs(m.x - Math.round(m.x)) < 0.03 &&
        (d > 0 ? box.scrollTop + box.clientHeight < box.scrollHeight - 1 : box.scrollTop > 0)
      )
        inside = true
      if (inside && !horiz) return
      e.preventDefault()
      steer(d / Math.min(950, Math.max(540, world.clientHeight)))
    }
    function scroll(e: Event) {
      const box = e.target as HTMLElement
      if (box.closest(".active")) m.local = box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight)
    }
    let drag: number[] | null = null,
      reading: HTMLElement | null = null
    function down(e: PointerEvent) {
      const el = e.target as HTMLElement
      if (
        !e.isPrimary ||
        e.button ||
        el.closest("button,input,summary,textarea") ||
        (e.pointerType === "mouse" && el.closest(".scrollText"))
      )
        return
      reading = el.closest(".active .scrollText")
      drag = [e.clientX, e.clientY, 0]
      world.setPointerCapture(e.pointerId)
    }
    function pointer(e: PointerEvent) {
      if (!drag || !e.isPrimary) return
      const x = drag[0] - e.clientX,
        y = drag[1] - e.clientY
      if (!drag[2]) drag[2] = Math.abs(x) > Math.abs(y) ? 1 : 2
      if (
        drag[2] === 2 &&
        reading &&
        Math.abs(m.x - active) < 0.03 &&
        (y > 0 ? reading.scrollTop + reading.clientHeight < reading.scrollHeight - 1 : reading.scrollTop > 0)
      ) {
        reading.scrollTop += y
        drag = [e.clientX, e.clientY, 2]
        return
      }
      steer(
        drag[2] === 1 ? x / Math.min(500, world.clientWidth * 0.69) : y / Math.min(600, world.clientHeight * 0.73),
      )
      drag = [e.clientX, e.clientY, drag[2]]
    }
    function up() {
      drag = null
    }
    function flush() {
      live.current.commit(m.x)
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      const dt = Math.min(50, now - prev || 16)
      prev = now
      const { coords, paused } = live.current
      if (paused || document.hidden) return
      if (!drag && now - m.time > 100 && Math.abs(m.target - Math.round(m.target)) < 0.08)
        m.target = Math.round(m.target)
      const old = m.x
      m.x += (m.target - m.x) * (reduced.matches ? 1 : 1 - Math.exp(-dt / (drag ? 35 : 78)))
      if (Math.abs(m.x - m.target) < 0.00045) m.x = m.target
      m.dx += ((1000 * (m.x - old + 0.28 * (m.local - prevLocal))) / dt - m.dx) * (1 - Math.exp(-dt / 85))
      if (m.x === m.target && !drag && now - m.time > 105 && m.x !== live.current.start) flush()
      const r = Math.round(m.x)
      if (active !== r) {
        active = r
        setRoom(r)
        m.local = 0
      }
      prevLocal = m.local
      const i = Math.floor(m.x),
        f = m.x - i
      const [x, y] = coords[i].map((a, k) => {
        const b = coords[i + 1]?.[k] ?? a,
          u = (a - (coords[i - 1]?.[k] ?? a)) * 0.12 + (b - a) * 0.12,
          v = ((coords[i + 2]?.[k] ?? b) - a) * 0.12
        return a + (b - a) * f * f * (3 - 2 * f) + f * (1 - f) * (u * (1 - f) - v * f)
      })
      const stationary = Math.abs(m.dx) < 0.002
      if (now - lastAudio > 32) {
        locationSound(ch, m.x, m.dx)
        footsteps(m.x + m.local * 0.28, m.dx)
        lastAudio = now
      }
      if (
        reduced.matches &&
        lastStatic === m.x &&
        lastWidth === innerWidth + coords[1][0] &&
        lastHeight === innerHeight + coords[1][1] &&
        ch !== 4 &&
        ch !== 2
      )
        return
      lastWidth = innerWidth + coords[1][0]
      lastHeight = innerHeight + coords[1][1]
      lastStatic = m.x
      if (now - lastDraw < (stationary ? 40 : 0) && old === m.x) return
      lastDraw = now
      if (!reduced.matches) t += Math.min(0.08, (now - (lastPaint || now)) * 0.001)
      lastPaint = now
      const step = reduced.matches ? 0 : Math.min(1, Math.abs(m.dx))
      const phase = (m.x + m.local * 0.28) * Math.PI * 8
      for (const bridge of plane.querySelectorAll<HTMLElement>(".corridor")) {
        const progress = m.x - Number(bridge.dataset.path)
        const distance = Math.abs(progress - 0.5)
        bridge.style.opacity = String(Math.min(1, Math.max(0, (0.43 - distance) * 4)))
        if (distance >= 0.43) continue
        for (const word of bridge.querySelectorAll<HTMLElement>("b")) {
          const amount = reduced.matches
            ? 1
            : Math.max(0, Math.min(1, (progress - 0.12 - Number(word.dataset.at) * 0.27) * 10))
          word.style.opacity = String(0.22 + amount * 0.78)
          word.style.transform = "translateY(" + (1 - amount) * 12 + "px)"
        }
      }
      plane.style.transform = `translate3d(${-x + step * 3 * Math.sin(phase)}px,${-y + step * 4 * Math.cos(phase * 2)}px,0)`
      const depth = reduced.matches ? 0 : m.x + m.local * 0.13
      world.style.setProperty("--depth", String(depth))
      for (const node of plane.querySelectorAll<HTMLElement>(".room")) {
        const d = Number(node.dataset.room) - m.x
        node.style.opacity = String(1 - 0.68 * Math.min(1, Math.abs(d)))
        node.style.setProperty("--offset", String(reduced.matches ? 0 : d))
      }
      if (ch === 4) {
        const surfaces = plane.querySelectorAll<HTMLCanvasElement>(".water")
        for (const surface of surfaces)
          surface.dispatchEvent(new CustomEvent("tide", { detail: t + depth * 0.46 }))
      }
      paint(depth, reduced.matches ? 0 : m.dx, t)
    }
    world.addEventListener("wheel", wheel, { passive: false })
    world.addEventListener("scroll", scroll, true)
    world.addEventListener("pointerdown", down)
    world.addEventListener("pointermove", pointer)
    world.addEventListener("lostpointercapture", up)
    const hide = () => flushSync(flush)
    window.addEventListener("pagehide", hide)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      world.removeEventListener("wheel", wheel)
      world.removeEventListener("scroll", scroll, true)
      world.removeEventListener("pointerdown", down)
      world.removeEventListener("pointermove", pointer)
      world.removeEventListener("lostpointercapture", up)
      window.removeEventListener("pagehide", hide)
    }
  }, [ch, running, map, walk])
  return {
    room,
    state,
    reset,
    seek: (n: number) => {
      state.current.target = n
      state.current.time = 0
    },
  }
}
