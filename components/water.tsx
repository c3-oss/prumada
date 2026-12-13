"use client"
import { useRef, useEffect } from "react"
export function Water({ amount }: { amount: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const depth = useRef(amount)
  useEffect(() => {
    depth.current = amount
  }, [amount])
  useEffect(() => {
    const canvas = ref.current!,
      gl = canvas.getContext("webgl2")
    if (!gl) return
    const prog = gl.createProgram()!
    for (const [kind, src] of [
      [
        gl.VERTEX_SHADER,
        `#version 300 es
 void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`,
      ],
      [
        gl.FRAGMENT_SHADER,
        `#version 300 es
 precision highp float;
 uniform float t,h;
 out vec4 color;
 void main(){
 vec2 p=gl_FragCoord.xy/vec2(620.,300.);
 float a=sin(p.x*46.+t+sin(p.y*70.))*0.009+sin(13.*p.x-t)*.023;
 float z=p.y+a;
 float r=fract(sin(dot(floor(p*vec2(290.,155.)),vec2(12.1,87.2)))*43758.);
 float b=step(.74,r+sin(48.*p.x+3.*sin(p.y*60.+t)+a*63.)*.26);
 if(z>=h){color=vec4(0.);return;} color=vec4(mix(vec3(.03,.12,.15),vec3(.91,.85,.7),z>h-.016?1.:b*.62),z<h?1.:0.);
 }`,
      ],
    ] as const) {
      const sh = gl.createShader(kind)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      gl.attachShader(prog, sh)
      gl.deleteShader(sh)
    }
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    const time = gl.getUniformLocation(prog, "t"),
      level = gl.getUniformLocation(prog, "h")
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    function draw(t: number) {
      gl!.uniform1f(time, reduced.matches ? 0 : t)
      gl!.uniform1f(level, depth.current / 42)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }
    const tide = (e: Event) => draw((e as CustomEvent<number>).detail)
    canvas.addEventListener("tide", tide)
    draw(0)
    return () => {
      canvas.removeEventListener("tide", tide)
      gl.deleteProgram(prog)
    }
  }, [])
  return (
    <canvas
      className="water"
      ref={ref}
      width="620"
      height="300"
      style={{ background: "linear-gradient(transparent " + (100 - amount * 2.38) + "%,#285666 0)" }}
    />
  )
}
