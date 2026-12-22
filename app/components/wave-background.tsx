"use client";

import { useEffect, useRef } from "react";

// A shared centerline and a positive width keep the strands apart at every bend.
const columns = Array.from({ length: 193 }, (_, i) => {
  const x = (900 * i) / 192;
  const center =
    236 + 26 * Math.exp(-((x / 260) ** 2)) + 48 * Math.sin((x - 130) / 66);
  const width =
    350 +
    144 * Math.exp(-(((x - 478) / 138) ** 2)) +
    134 * Math.exp(-(((x - 850) / 120) ** 2));
  return { x, center, width };
});

function spring() {
  let value = 0;
  let velocity = 0;
  return (target: number, dt: number) => {
    velocity += ((target - value) * 125 - velocity * 15) * dt;
    value += velocity * dt;
    return value;
  };
}

export function WaveBackground({ visible }: { visible: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lineCount = 25;
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    const container = canvas.parentElement;
    if (!context || !container || !visible) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followX = spring();
    const followY = spring();
    const pressure = spring();
    let x = 0,
      y = 0,
      hover = 0;
    let frame = 0,
      last = 0,
      time = 0;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reduced.matches) return;
      const rect = canvas.getBoundingClientRect();
      x = ((event.clientX - rect.left) / rect.width) * 900;
      y = ((event.clientY - rect.top) / rect.height) * 480;
      hover = x >= 0 ? 1 : 0;
    };
    const leave = () => {
      hover = 0;
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      time += dt;
      const px = followX(x, dt);
      const py = followY(y, dt);
      const strength = pressure(hover, dt);
      const motion = reduced.matches ? 0 : 1;
      context.clearRect(0, 0, 900, 480);
      context.beginPath();
      for (let i = 0; i < lineCount; i++) {
        const f = i / (lineCount - 1);
        for (const point of columns) {
          const base = point.center + point.width * (f - 0.5);
          const phase = point.x * 0.009 - time * 0.85 + f * 0.6;
          const wave =
            17 * Math.sin(phase) + 7 * Math.sin(phase * 1.7 + time * 0.5);
          const dx = point.x - px;
          const dy = base + wave - py;
          const push =
            strength * 0.025 * Math.exp(-(dx * dx + dy * dy) / 16000);
          const height = base + motion * (wave + dy * push);
          if (point.x === 0) context.moveTo(0, height);
          else context.lineTo(point.x, height);
        }
      }
      context.stroke();
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      cancelAnimationFrame(frame);
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      context!.setTransform(
        canvas.width / 900,
        0,
        0,
        canvas.height / 480,
        0,
        0,
      );
      context!.strokeStyle = getComputedStyle(canvas).color;
      context!.lineWidth = 0.85;
      draw(performance.now());
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reduced.addEventListener("change", resize);
    container.addEventListener("pointermove", move);
    container.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", resize);
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerleave", leave);
    };
  }, [visible]);

  return <canvas ref={ref} className="footer-waves" aria-hidden="true" />;
}
