"use client";
import { memo, useRef, useEffect } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const digits = [
  { id: "left four", digit: "4", x: 9 },
  { id: "zero", digit: "0", x: 37.5 },
  { id: "right four", digit: "4", x: 66 },
];
type Body = (typeof digits)[number] & { y: number; vx: number; vy: number };
function clamp(value: number, max: number) {
  return Math.max(0, Math.min(max, value));
}
function collide(a: Body, b: Body, held?: string) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    d = Math.hypot(dx, dy);
  if (d >= 25) return;
  const nx = d ? dx / d : 1,
    ny = d ? dy / d : 0,
    wa = Number(a.id !== held),
    wb = Number(b.id !== held);
  const gap = (25 - d) / (wa + wb);
  const impulse = Math.min(0, (((b.vx - a.vx) * nx + (b.vy - a.vy) * ny) * 1.65) / (wa + wb));
  a.x -= nx * gap * wa;
  a.y -= ny * gap * wa;
  b.x += nx * gap * wb;
  b.y += ny * gap * wb;
  a.vx += impulse * nx * wa;
  a.vy += impulse * ny * wa;
  b.vx -= impulse * nx * wb;
  b.vy -= impulse * ny * wb;
}
function step(bodies: Body[], held: string | undefined, dt: number) {
  for (const b of bodies) {
    if (b.id === held) continue;
    b.vy += 210 * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= Math.exp(-2 * dt);
  }
  collide(bodies[0], bodies[1], held);
  collide(bodies[1], bodies[2], held);
  collide(bodies[0], bodies[2], held);
  for (const body of bodies) if (body.id !== held) contain(body);
}
function contain(b: Body) {
  if (b.x < 0 || b.x > 75) b.vx *= -0.65;
  if (b.y < 0 || b.y >= 25) b.vy = Math.abs(b.vy) < 9 ? 0 : -0.55 * b.vy;
  b.x = clamp(b.x, 75);
  b.y = clamp(b.y, 25);
}
export const InteractivePhysics404 = memo(function InteractivePhysics404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const bodies = useRef(digits.map((d) => ({ ...d, y: 25, vx: 0, vy: 0 })));
  const drag = useRef<{ id: string; pointer: number; dx: number; dy: number } | undefined>(
    undefined,
  );
  const frame = useRef(0);
  function paint() {
    bodies.current.forEach((b, i) => {
      const el = box.current?.children[i] as HTMLElement | undefined;
      if (el) {
        el.style.left = b.x + "%";
        el.style.top = b.y * 2 + "%";
      }
    });
  }
  function start() {
    if (frame.current || reduced) return;
    let last = performance.now();
    function tick(now: number) {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      step(bodies.current, drag.current?.id, dt);
      paint();
      frame.current = 0;
      if (
        bodies.current.some(
          (b) =>
            b.id !== drag.current?.id &&
            (b.y < 24.99 || Math.abs(b.vy) > 0.8 || Math.abs(b.vx) > 0.8),
        )
      )
        frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    },
    [reduced],
  );
  function bounce(id: string) {
    const b = bodies.current.find((x) => x.id === id);
    if (!b) return;
    if (reduced) {
      b.y = b.y === 25 ? 0 : 25;
      paint();
      return;
    }
    b.vy = -90;
    b.vx = b.x > 40 ? -35 : 35;
    start();
  }
  function point(e: React.PointerEvent) {
    const rect = box.current!.getBoundingClientRect();
    return {
      x: (100 * (e.clientX - rect.left)) / rect.width,
      y: (100 * (e.clientY - rect.top)) / rect.width,
    };
  }
  function grab(e: React.PointerEvent<HTMLButtonElement>, id: string) {
    if (drag.current) return;
    const b = bodies.current.find((x) => x.id === id)!;
    const p = point(e);
    drag.current = { id, pointer: e.pointerId, dx: p.x - b.x, dy: p.y - b.y };
    e.currentTarget.setPointerCapture(e.pointerId);
    b.vx = 0;
    b.vy = -75;
    if (reduced) {
      b.y = b.y === 25 ? 0 : 25;
      paint();
    }
  }
  function move(e: React.PointerEvent<HTMLButtonElement>, id: string) {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId || id !== d.id) return;
    const b = bodies.current.find((x) => x.id === id)!;
    const p = point(e);
    const x = clamp(p.x - d.dx, 75),
      y = clamp(p.y - d.dy, 25);
    b.vx = Math.max(-85, Math.min(85, (x - b.x) * 35));
    b.vy = Math.max(-85, Math.min(85, (y - b.y) * 35));
    b.x = x;
    b.y = y;
    paint();
    start();
  }
  function release(e: React.PointerEvent) {
    if (drag.current?.pointer !== e.pointerId) return;
    drag.current = undefined;
    start();
  }
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div
        ref={box}
        className="relative aspect-2/1 w-full max-w-xl overflow-hidden rounded-2xl bg-muted"
      >
        {digits.map(({ id, digit, x }) => (
          <motion.button
            key={id}
            type="button"
            aria-label={"Bounce " + id}
            className="absolute grid aspect-square w-1/4 touch-none place-items-center rounded-full bg-foreground font-mono text-5xl font-bold text-background select-none sm:text-7xl"
            style={{ left: x + "%", top: "50%" }}
            onPointerDown={(e) => grab(e, id)}
            onPointerMove={(e) => move(e, id)}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onClick={(e) => {
              if (!e.detail) bounce(id);
            }}
          >
            {digit}
          </motion.button>
        ))}
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">Give the numbers a bounce, or head back to the start.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
