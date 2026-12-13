export function landscape(canvas: HTMLCanvasElement, chapter: number) {
  const c = canvas.getContext("2d")!
  let width = 0,
    height = 0,
    visible = false
  return (position: number, velocity: number, time: number) => {
    const amount = Math.sin(Math.PI * position) ** 4
    if (amount < 0.015) {
      if (visible) c.clearRect(0, 0, width, height)
      visible = false
      return
    }
    visible = true
    if (width !== canvas.clientWidth || height !== canvas.clientHeight) {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const scale = Math.min(devicePixelRatio, 1.5)
      canvas.width = Math.ceil(width * scale)
      canvas.height = Math.ceil(height * scale)
      c.setTransform(scale, 0, 0, scale, 0, 0)
    }
    c.clearRect(0, 0, width, height)
    const phase = position * 2.4 + chapter
    const x = width * (0.5 + 0.22 * Math.cos(phase))
    const y = height * (0.5 + 0.31 * Math.sin(phase))
    const radius = Math.min(width, height) * 0.084
    c.strokeStyle = "#dfcbaa"
    c.lineWidth = 0.85
    for (let i = 0; i < 3; i++) {
      const wave = (time * 0.14 + i / 3) % 1
      c.globalAlpha = amount * 0.32 * Math.sin(wave * Math.PI)
      c.beginPath()
      const r = radius * (0.3 + wave)
      c.ellipse(x, y, r, r * (0.19 + chapter * 0.08), Math.atan(velocity) * 0.05, 0, Math.PI * 2)
      c.stroke()
    }
  }
}
