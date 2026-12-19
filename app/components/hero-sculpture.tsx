"use client";

import { useEffect, useRef } from "react";

// Control points run along the center of each sculpted stroke. Positive Z
// brings a bend toward the viewer where the stroke crosses itself.
type Point = [number, number, number];
function curve(x: number, ...points: Point[]) {
  return points.map(([u, v, z]) => [x + u, v, z]);
}
const k = (x: number) => [
  curve(x, [0, 3.2, -0.18], [0.04, 2, 0.22], [0, 0.94, 0.32], [0.03, 0, -0.12]),
  curve(
    x,
    [1.52, 2.1, 0.22],
    [0.9, 1.58, -0.16],
    [0.24, 1.08, -0.5],
    [0.86, 0.89, 0.28],
    [1.56, 0, 0.06],
  ),
];

const lettering = {
  Jakub: {
    width: 12.34,
    strokes: [
      curve(
        0,
        [0.48, 3.12, -0.22],
        [1.32, 3.21, 0.2],
        [1.84, 3.02, 0.34],
        [1.87, 2.13, -0.1],
        [1.86, 0.91, -0.36],
        [1.59, 0.23, -0.05],
        [0.94, 0, 0.32],
        [0.28, 0.27, 0.39],
        [0, 0.94, -0.08],
      ),
      curve(
        2.76,
        [1.78, 1.94, -0.38],
        [0.94, 2.1, -0.28],
        [0.22, 1.78, 0.2],
        [0, 0.98, 0.4],
        [0.26, 0.22, 0.07],
        [0.93, 0, -0.36],
        [1.57, 0.35, -0.34],
        [1.79, 1.16, 0.06],
        [1.8, 2.1, 0.48],
        [1.77, 1.1, 0.89],
        [1.84, 0.02, 0.46],
      ),
      ...k(5.42),
      curve(
        7.88,
        [0, 2.1, -0.2],
        [0, 0.86, 0.27],
        [0.26, 0.16, 0.3],
        [0.99, 0, -0.17],
        [1.63, 0.37, -0.34],
        [1.8, 1.18, 0.04],
        [1.8, 2.1, 0.54],
      ),
      curve(
        10.54,
        [0, 3.2, 0.06],
        [0.01, 2.08, 0.38],
        [0, 1.02, 0.32],
        [0.26, 0.24, -0.08],
        [0.92, 0, -0.34],
        [1.6, 0.33, -0.18],
        [1.8, 1.08, 0.32],
        [1.52, 1.86, 0.42],
        [0.85, 2.1, 0.04],
        [0.18, 1.77, -0.48],
        [0, 0.78, -0.56],
        [0, 0, -0.06],
      ),
    ],
  },
  Górnik: {
    width: 13.12,
    strokes: [
      curve(
        0,
        [2.32, 2.76, -0.28],
        [1.52, 3.2, 0.1],
        [0.55, 2.97, 0.41],
        [0.03, 2.08, 0.12],
        [0.08, 0.96, -0.38],
        [0.57, 0.2, -0.22],
        [1.4, 0, 0.24],
        [2.21, 0.39, 0.39],
        [2.48, 1.25, 0.04],
        [2.23, 1.56, -0.27],
        [1.38, 1.56, 0.19],
      ),
      curve(
        3.34,
        [1.55, 1.84, -0.51],
        [0.86, 2.1, -0.33],
        [0.22, 1.76, 0.08],
        [0, 0.98, 0.38],
        [0.3, 0.21, 0.21],
        [0.98, 0, -0.22],
        [1.64, 0.42, -0.33],
        [1.8, 1.19, 0.08],
        [1.55, 1.84, 0.38],
        [0.91, 2.11, 0.48],
      ),
      curve(3.34, [0.78, 2.97, 0.09], [1.03, 3.14, 0.2], [1.24, 3.4, 0.02]),
      curve(6, [0, 2.1, -0.43], [0.02, 1.14, -0.28], [0, 0, 0.15]),
      curve(
        6,
        [0.03, 1, 0.57],
        [0.31, 1.76, 0.31],
        [0.73, 2.05, -0.08],
        [1.15, 2.1, -0.26],
      ),
      curve(
        8,
        [0, 0, 0.26],
        [0, 1.17, -0.21],
        [0.24, 1.88, -0.27],
        [0.95, 2.1, 0.1],
        [1.62, 1.82, 0.38],
        [1.8, 1.07, 0.11],
        [1.8, 0, -0.21],
      ),
      curve(10.66, [0, 2.1, -0.22], [0.04, 1.02, 0.27], [0, 0, -0.12]),
      curve(10.66, [0, 3, 0.1], [0.02, 3.04, 0.12]),
      ...k(11.52),
    ],
  },
};

// Interpolate through the control points and sweep a circular cross-section
// perpendicular to the 3D tangent. Only the two ends of a path have caps.
const vertex = `#version 300 es
uniform vec3 angles;
uniform float width;
uniform vec3 points[16];
uniform int lastPoint;
out vec3 normal;
out vec3 position;
mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}
vec3 rotateModel(vec3 v) {
  v.xy = turn(angles.z) * v.xy;
  v.yz = turn(angles.x) * v.yz;
  v.xz = turn(angles.y) * v.xz;
  return v;
}
const float pi = 3.14159265;
void main() {
  float stepIndex = float(gl_VertexID / 2 - 12) / 24.;
  float u = clamp(stepIndex, 0., float(lastPoint));
  int i = min(int(u),lastPoint-1);
  float t = u - float(i);
  vec3 p = points[i], q = points[i+1];
  vec3 m = .5*(q-points[max(0,i-1)]);
  vec3 n = .5*(points[min(lastPoint,i+2)]-p);
  vec3 b = 3.*(q-p)-2.*m-n;
  vec3 c = 2.*(p-q)+m+n;
  vec3 center = p+t*(m+t*(b+t*c))-vec3(width*.5,1.68,0.);
  vec3 tangent = normalize(m+t*(2.*b+3.*t*c));
  vec3 side = normalize(cross(tangent,vec3(0.,0.,1.)));
  float a = float(gl_InstanceID + gl_VertexID % 2)*2.*pi/40.;
  vec3 radial = side*cos(a)+cross(tangent,side)*sin(a);
  float cap = (stepIndex-u)*pi;
  normal = rotateModel(radial*cos(cap)+tangent*sin(cap));
  position = rotateModel(center)+.35*normal;
  gl_Position = vec4(position.xy / vec2(width*.5+.68,2.35), -position.z / 6., 1.-position.z / 70.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 position;
out vec4 color;
void main() {
  vec3 n = normalize(normal);
  vec3 eye = normalize(vec3(0,0,20)-position);
  vec3 r = reflect(-eye,n);
  float band = dot(r,normalize(vec3(.32,1.,.18)));
  float key = smoothstep(.12,.65,band) * (1.-smoothstep(.66,.83,band));
  float strip = exp(-85.*pow(abs(band+.48),2.));
  float rim = pow(1.-clamp(dot(n,eye),0.,1.),3.);
  vec3 metal = vec3(.105,.11,.13) + vec3(.77,.8,.86)*key
    + vec3(.39,.43,.54)*strip + vec3(.65,.67,.7)*rim;
  metal += vec3(.28)*smoothstep(.8,1.,-r.x);
  color = vec4(metal * (.87 + .085*position.z),1.);
}`;

export function HeroSculpture({ word }: { word: keyof typeof lettering }) {
  const { width, strokes } = lettering[word];
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2", { antialias: true });
    if (!canvas) return;
    if (!gl) {
      canvas.hidden = true;
      return;
    }
    const program = gl.createProgram();
    if (!program) {
      canvas.hidden = true;
      return;
    }
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.hidden = true;
      console.warn(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.uniform1f(gl.getUniformLocation(program, "width"), width);
    const points = gl.getUniformLocation(program, "points[0]");
    const lastPoint = gl.getUniformLocation(program, "lastPoint");
    const paths = strokes.map((stroke) => new Float32Array(stroke.flat()));
    const angles = gl.getUniformLocation(program, "angles");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      phase = 0,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    let visible = false;

    const draw = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      if (!reduced.matches) {
        phase += dt * 0.00065;
        x += (targetX - x) * dt * 0.006;
        y += (targetY - y) * dt * 0.006;
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(
        angles,
        0.09 * Math.sin(phase) + y,
        0.08 * Math.cos(phase) + x,
        0.012 * Math.sin(phase),
      );
      for (const path of paths) {
        const segments = path.length / 3 - 1;
        gl.uniform3fv(points, path);
        gl.uniform1i(lastPoint, segments);
        // 24 rings per segment plus 12 rings per end cap.
        gl.drawArraysInstanced(
          gl.TRIANGLE_STRIP,
          0,
          (segments * 24 + 25) * 2,
          40,
        );
      }
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    const move = (event: PointerEvent) => {
      if (!visible || reduced.matches || event.pointerType === "touch") return;
      targetX = (event.clientX / innerWidth - 0.5) * 0.24;
      targetY = (0.5 - event.clientY / innerHeight) * 0.4;
    };
    window.addEventListener("pointermove", move);
    reduced.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", refresh);
      gl.deleteProgram(program);
    };
  }, [width, strokes]);

  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      width={Math.round((width + 1.36) * 100)}
      height={470}
      className="hero-sculpture"
    />
  );
}
