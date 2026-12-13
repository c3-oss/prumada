let context: AudioContext, master: GainNode, foreground: GainNode, air: GainNode
let noise: AudioBuffer,
  level = 0,
  chapter = -1,
  lastStep = 0,
  nextTap = 0,
  side = 1
const winds: { gain: GainNode; filter: BiquadFilterNode; pan: StereoPannerNode }[] = []

function openStage() {
  context = new AudioContext()
  master = context.createGain()
  master.connect(context.destination)
  foreground = context.createGain()
  foreground.connect(master)
  air = context.createGain()
  air.gain.value = 0
  air.connect(master)
  noise = context.createBuffer(1, context.sampleRate * 4, context.sampleRate)
  const wave = noise.getChannelData(0)
  for (let i = 0; i < wave.length; i++) wave[i] = Math.random() * 2 - 1
  const wind = context.createBufferSource()
  wind.buffer = noise
  wind.loop = true
  for (const q of [0.65, 11, 4]) {
    const gain = context.createGain(),
      filter = context.createBiquadFilter(),
      pan = context.createStereoPanner()
    filter.type = "bandpass"
    filter.Q.value = q
    wind.connect(filter).connect(pan).connect(gain).connect(air)
    winds.push({ gain, filter, pan })
  }
  wind.start()
}

export function listen(volume: number) {
  level = volume
  if (!volume) {
    if (context) {
      silence()
      master.gain.value = 0
      void context.suspend()
    }
    return
  }
  if (!window.AudioContext) return
  if (!context) openStage()
  void context.resume()
  master.gain.value = volume
}

export function audible() {
  return !!level && context?.state === "running"
}

export function silence() {
  if (!context) return
  const now = context.currentTime
  air.gain.setTargetAtTime(0, now, 0.035)
  const tail = foreground
  tail.gain.setTargetAtTime(0, now, 0.009)
  window.setTimeout(() => tail.disconnect(), 75)
  foreground = context.createGain()
  foreground.connect(master)
}

function envelope(
  source: AudioScheduledSourceNode,
  out: AudioNode,
  delay: number,
  duration: number,
  amp: number,
  attack: number,
  pan: number,
) {
  const volume = context.createGain(),
    stereo = context.createStereoPanner()
  const start = context.currentTime + delay
  stereo.pan.value = pan
  volume.gain.setValueAtTime(0, start)
  volume.gain.linearRampToValueAtTime(amp, start + attack)
  volume.gain.exponentialRampToValueAtTime(0.00001, start + duration)
  out.connect(volume).connect(stereo).connect(foreground)
  source.start(start)
  source.stop(start + duration + 0.01)
}

function ring(hz: number, d: number, amp: number, delay = 0, pan = 0, end = hz, attack = 0.003) {
  const osc = context.createOscillator(),
    t = context.currentTime + delay
  osc.frequency.setValueAtTime(hz, t)
  osc.frequency.exponentialRampToValueAtTime(end, t + d * 0.58)
  envelope(osc, osc, delay, d, amp, attack, pan)
}

function brush(hz: number, d: number, amp: number, delay = 0, pan = 0, attack = 0.004) {
  const breath = context.createBufferSource(),
    filter = context.createBiquadFilter()
  breath.buffer = noise
  filter.type = "bandpass"
  filter.frequency.value = hz
  filter.Q.value = 0.85
  breath.connect(filter)
  envelope(breath, filter, delay, d, amp, attack, pan)
}

export function tone(f: number, d = 0.23, amp = 0.16, delay = 0) {
  if (audible()) ring(f, d, amp, delay)
}

export function arrival() {
  if (!context || !level) return
  for (const [j, t] of [0.45, 1.08, 2.04].entries()) {
    const pan = (1 - j) * 0.45
    ring(142, 0.61, 0.16, t, pan, 127)
    ring(277, 0.26, 0.09, t, pan)
    brush(940, 0.13, 0.22, t, pan)
    ring(97, 0.95, 0.04, t + 0.14, -pan)
  }
}

export function knock(material: number) {
  if (!audible()) return
  if (material === 0) {
    brush(2440, 0.09, 0.24)
    for (const [n, f] of [732, 1109, 1831, 3040].entries()) ring(f, 1.21 - n * 0.16, 0.17 / (1 + n))
  } else if (material === 1) {
    brush(950, 0.135, 0.56)
    ring(370, 0.15, 0.27, 0, 0, 302)
    ring(581, 0.085, 0.14)
    brush(1800, 0.086, 0.18, 0.037)
  } else {
    brush(460, 0.18, 0.45)
    ring(167, 0.63, 0.33, 0, 0, 128)
    ring(310, 0.45, 0.16)
    ring(155, 0.54, 0.13, 0.093)
  }
}

export function occupation(line: number) {
  if (!audible()) return
  if (line === 0) {
    for (const t of [0, 0.16, 0.5, 0.66]) {
      ring(1560, 0.13, 0.105, t, -0.3)
      ring(2500, 0.055, 0.05, t, -0.3)
      brush(4600, 0.061, 0.28, t, -0.3)
    }
    brush(970, 0.65, 0.2, 0.77, -0.27, 0.17)
  } else if (line === 1) {
    for (const [j, f] of [1220, 2320, 2960, 1680, 2590, 1510, 2140, 1160, 2980].entries()) {
      const t = j * 0.062 + (j > 4 ? 0.27 : 0)
      ring(f, 0.4, 0.072, t)
      ring(f * 1.63, 0.26, 0.042, t)
      brush(3000, 0.09, 0.17, t)
    }
  } else {
    brush(2800, 1.4, 0.19, 0, 0.35, 0.24)
    brush(4700, 1.1, 0.13, 0.34, 0.26, 0.23)
    ring(961, 1.15, 0.025, 0.05, 0.3, 1393, 0.21)
  }
}

export function china(seat: number) {
  if (!audible()) return
  const pan = Math.sin((seat * Math.PI) / 3) * 0.62,
    f = [954, 741, 835][seat % 3]
  brush(3500, 0.058, 0.125, 0, pan)
  ring(f, 1.14, 0.116, 0, pan)
  ring(f * 1.006, 0.69, 0.073, 0, pan)
  ring(f * 2.71, 0.26, 0.038, 0, pan)
}

export function pour(litres: number, vessel: number) {
  if (!audible()) return
  const pan = (vessel - 1) * 0.55
  brush(1250, 0.39 + litres * 0.17, 0.24, 0, pan, 0.106)
  for (let j = 0; j < 3 + litres * 3; j++) {
    const f = (235 + Math.random() * 360) * (1 + j * 0.042)
    ring(f, 0.116, 0.089, j * 0.043, pan, f * 1.7)
  }
}

export function bell(floor: number) {
  if (!audible()) return
  const f = 660 * 2 ** (-floor / 12)
  ring(f, 0.76, 0.185)
  ring(f * 1.47, 0.53, 0.09)
  ring(f * 2.51, 0.43, 0.04)
}

export function foley(kind: "shutter" | "fold" | "plug" | "turn" | "pencil" | "wire") {
  if (!audible()) return
  switch (kind) {
    case "shutter":
      brush(2400, 0.12, 0.34)
      brush(1310, 0.16, 0.51, 0.105)
      ring(345, 0.13, 0.13, 0.1)
      break
    case "fold":
      brush(1800, 0.81, 0.22, 0, -0.35, 0.135)
      brush(3600, 0.42, 0.16, 0.18, 0.32, 0.045)
      break
    case "plug":
      brush(1750, 0.085, 0.3)
      ring(281, 0.16, 0.16)
      brush(530, 0.1, 0.34, 0.054)
      break
    case "turn":
      ring(86, 1.8, 0.21, 0, 0, 49, 0.22)
      brush(370, 1.35, 0.37, 0, 0, 0.21)
      brush(710, 0.21, 0.45, 0.39)
      break
    case "pencil":
      brush(3100, 0.19, 0.156, 0, -0.12, 0.065)
      brush(2260, 0.29, 0.161, 0.08, 0.16, 0.096)
      break
    case "wire":
      for (const d of [0, 0.44]) {
        ring(441, 0.45, 0.085, d)
        ring(478, 0.45, 0.08, d)
      }
  }
}

const tapes = new Map<string, Promise<AudioBuffer>>()
export async function readTape(id: string | number, pt: boolean, signal: AbortSignal) {
  const url = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/sound/" + (pt ? "pt-" : "") + id + ".mp3"
  if (!tapes.has(url))
    tapes.set(
      url,
      fetch(url, { signal: AbortSignal.timeout(6000) })
        .then(async (r) => {
          if (!r.ok) throw Error("Tape unavailable")
          return context.decodeAudioData(await r.arrayBuffer())
        })
        .catch((e) => {
          tapes.delete(url)
          throw e
        }),
    )
  const buffer = await tapes.get(url)!
  if (signal.aborted || !audible()) return 0
  const voice = context.createBufferSource()
  voice.buffer = buffer
  voice.connect(foreground)
  voice.start()
  signal.addEventListener("abort", () => voice.stop(), { once: true })
  return buffer.duration * 1000
}

const rooms = [
  [203, 401, 1310],
  [124, 552, 2920],
  [238, 434, 680],
  [0, 0, 0],
  [120, 287, 830],
  [250, 830, 1630],
  [170, 331, 490],
]
export function locationSound(ch: number, p: number, v = 0) {
  if (!audible()) return
  const now = context.currentTime
  if (chapter !== ch) {
    chapter = ch
    previousPosition = p
    lastStep = p
    nextTap = now
  }
  if (previousPosition !== p) passing(ch, p)
  const speed = Math.min(1, Math.abs(v) * 0.5)
  const distance = Math.sin(Math.PI * p) ** 2
  const amount = ch === 3 || distance < 0.03 || speed < 0.004 ? 0 : distance * (0.22 + speed * 0.78)
  air.gain.setTargetAtTime(amount, now, amount ? 0.075 : 0.155)
  if (!amount) return
  winds.forEach(({ pan, gain, filter }, j) => {
    const d = j + 0.38 - p
    const near = 1 / (1 + 2 * d * d)
    pan.pan.setTargetAtTime(Math.tanh(d) * 0.85, now, 0.08)
    gain.gain.setTargetAtTime((0.2 + near) * [0.31, 0.42, 0.14][j], now, 0.12)
    filter.frequency.setTargetAtTime(rooms[ch][j] * (1 + 0.13 * speed + 0.06 * Math.sin(p * 8)), now, 0.09)
  })
}

export function footsteps(distance: number, speed: number) {
  if (!audible() || [2, 3].includes(chapter) || Math.abs(speed) < 0.04) return
  const now = context.currentTime
  if (Math.abs(distance - lastStep) < 0.14 || now < nextTap) return
  lastStep = distance
  nextTap = now + 0.22
  side = -side
  const weight = Math.min(1, Math.abs(speed))
  brush([780, 490, 680, 580, 1050, 430, 960][chapter], 0.184, 0.11 + 0.18 * weight, 0, side * 0.24)
  brush(1410, 0.13, 0.08, 0.065, side * 0.24)
  ring(95 + side * 7, 0.18, 0.087, 0, side * 0.24, 67)
  if (chapter === 4) ring(520, 0.19, 0.044, 0.074, side * 0.28, 920)
}

export function pluck(letter: string) {
  if (!audible()) return
  const f = [196, 293.66, 261.63, 164.81]["MALI".indexOf(letter)]
  const pan = ("ILMA".indexOf(letter) - 1.5) * 0.26
  brush(2180, 0.067, 0.095, 0, pan)
  ring(f, 2.1, 0.165, 0, pan, f * 0.997, 0.016)
  ring(2 * f, 1.5, 0.09, 0, pan, 2 * f, 0.006)
  ring(f * 3.01, 0.63, 0.062, 0.007, pan)
}

let previousPosition = 0
function passing(ch: number, p: number) {
  const start = previousPosition
  previousPosition = p
  if (!audible() || Math.abs(p - start) > 0.4) return
  const crossed = (point: number) => p >= point !== start >= point
  const pan = p > start ? 0.58 : -0.58
  if (ch === 0 && p > 2) {
    for (let j = 0; j < 6; j++) {
      if (!crossed(2.31 + j * 0.076)) continue
      const f = 392 * 2 ** (-j / 6)
      ring(f, 0.88, 0.058, 0, pan)
      ring(f * 2.01, 0.43, 0.026, 0, pan)
      break
    }
  }
  if (ch === 1 && [0.36, 1.36, 2.36].some(crossed)) {
    brush(1660, 0.56, 0.123, 0, pan, 0.1)
    brush(2340, 0.17, 0.104, 0.24, pan)
  }
  if (ch === 2 && crossed(1.28)) {
    ring(431, 1.72, 0.053, 0, -pan, 443, 0.55)
    ring(439, 1.49, 0.047, 0.15, pan, 451, 0.45)
  }
  if (ch === 5 && crossed(0.68)) {
    for (const [j, f] of [954, 741, 835].entries()) ring(f, 1.44, 0.029, j * 0.17, (1 - j) * pan)
  }
  if (ch === 6 && crossed(2.62)) knock(1)
}
