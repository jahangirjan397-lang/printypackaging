"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

// Winter decoration: light snowfall over every page, with snow settling on the
// main buttons and along the bottom of the screen. It turns itself on and off
// by date, and visitors can switch it off with the snowflake button.

// US winter, December to the end of February. First and last day, as [month, day]
const seasonStart = [12, 1];
const seasonEnd = [2, 29];

const storageKey = "printy-snow";
// Snow collects on these. Kept short: their position is read on every frame.
const ledgeSelector = 'main a[class*="bg-[#FF6A00]"], section a[class*="bg-[#FF6A00]"], [data-snow-ledge]';
const maxLedges = 10;

type SnowState = "none" | "on" | "off";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  listeners.add(listener);
  motion.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    motion.removeEventListener("change", listener);
  };
}

function inSeason(date: Date) {
  const day = (date.getMonth() + 1) * 100 + date.getDate();
  const start = seasonStart[0] * 100 + seasonStart[1];
  const end = seasonEnd[0] * 100 + seasonEnd[1];
  return start <= end ? day >= start && day <= end : day >= start || day <= end;
}

// Used only when the browser blocks storage
let memoryChoice: string | null = null;

function readState(): SnowState {
  if (!inSeason(new Date())) return "none";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "none";
  try {
    return (window.localStorage.getItem(storageKey) ?? memoryChoice) === "off" ? "off" : "on";
  } catch {
    return memoryChoice === "off" ? "off" : "on";
  }
}

function saveChoice(choice: "on" | "off") {
  memoryChoice = choice;
  try {
    window.localStorage.setItem(storageKey, choice);
  } catch {
    // The choice still holds until the page is reloaded
  }
  listeners.forEach((listener) => listener());
}

// White flakes with a soft blue edge, so they show on white and dark sections
function makeSprite(kind: "dot" | "crystal") {
  const sprite = document.createElement("canvas");
  sprite.width = 48;
  sprite.height = 48;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  ctx.translate(24, 24);

  if (kind === "dot") {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 22);
    glow.addColorStop(0, "rgba(255,255,255,1)");
    glow.addColorStop(0.45, "rgba(236,246,252,0.95)");
    glow.addColorStop(0.75, "rgba(158,196,220,0.55)");
    glow.addColorStop(1, "rgba(158,196,220,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(-24, -24, 48, 48);
    return sprite;
  }

  const draw = (color: string, width: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    for (let arm = 0; arm < 6; arm++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -19);
      ctx.moveTo(0, -11);
      ctx.lineTo(-5, -16);
      ctx.moveTo(0, -11);
      ctx.lineTo(5, -16);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
  };
  draw("rgba(140,184,212,0.75)", 5);
  draw("rgba(255,255,255,1)", 2);
  return sprite;
}

type Flake = {
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  phase: number;
  angle: number;
  spin: number;
  crystal: boolean;
};

function makeFlake(width: number, height: number, anywhere: boolean): Flake {
  const depth = Math.random();
  const crystal = depth > 0.85;
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -20,
    size: crystal ? 10 + Math.random() * 6 : 3.5 + depth * 5,
    speed: 18 + depth * 32,
    sway: 8 + Math.random() * 18,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.8,
    crystal,
  };
}

// A soft, slightly uneven mound of snow sitting on a flat edge
function drawMound(
  ctx: CanvasRenderingContext2D,
  left: number,
  right: number,
  base: number,
  depth: number,
  seed: number,
) {
  const width = right - left;
  if (width < 20 || depth < 0.5) return;
  const taper = Math.min(26, width / 4);
  ctx.beginPath();
  ctx.moveTo(left, base);
  for (let x = 0; x <= width; x += 6) {
    const edge = Math.min(1, x / taper, (width - x) / taper);
    const bumps = 0.78 + 0.14 * Math.sin(x / 23 + seed) + 0.08 * Math.sin(x / 9 + seed * 2);
    ctx.lineTo(left + x, base - depth * Math.sin((Math.max(0, edge) * Math.PI) / 2) * bumps);
  }
  ctx.lineTo(right, base);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function runSnow(canvas: HTMLCanvasElement, settled: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const settledCtx = settled.getContext("2d");
  if (!ctx || !settledCtx) return () => {};

  const dot = makeSprite("dot");
  const crystal = makeSprite("crystal");
  let width = 0;
  let height = 0;
  let flakes: Flake[] = [];
  let ledges: { element: Element; depth: number; seed: number }[] = [];
  let bank = 0;
  let frame = 0;
  let last = 0;
  let ledgeScan = 0;

  function resize() {
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    for (const [target, context] of [
      [canvas, ctx],
      [settled, settledCtx],
    ] as const) {
      target.width = Math.round(width * ratio);
      target.height = Math.round(height * ratio);
      target.style.width = `${width}px`;
      target.style.height = `${height}px`;
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    const count = Math.round(Math.min(45, Math.max(14, (width * height) / 26000)));
    flakes = Array.from({ length: count }, (_, i) => flakes[i] ?? makeFlake(width, height, true));
  }

  // Finds the buttons on screen now; ones already snowed on keep their depth
  function scanLedges() {
    const next: typeof ledges = [];
    for (const element of document.querySelectorAll(ledgeSelector)) {
      if (next.length >= maxLedges) break;
      const box = element.getBoundingClientRect();
      if (box.width < 60 || box.bottom < 0 || box.top > height) continue;
      next.push(
        ledges.find((ledge) => ledge.element === element) ?? {
          element,
          depth: 0,
          seed: Math.random() * 6,
        },
      );
    }
    ledges = next;
  }

  function tick(now: number) {
    frame = window.requestAnimationFrame(tick);
    const seconds = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!ctx || !settledCtx) return;

    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 0.75;
    for (let i = 0; i < flakes.length; i++) {
      const flake = flakes[i];
      flake.y += flake.speed * seconds;
      flake.phase += seconds * 0.9;
      flake.x += Math.sin(flake.phase) * flake.sway * seconds;
      flake.angle += flake.spin * seconds;
      if (flake.y > height + 20) flakes[i] = makeFlake(width, height, false);
      ctx.save();
      ctx.translate(flake.x, flake.y);
      ctx.rotate(flake.angle);
      ctx.drawImage(flake.crystal ? crystal : dot, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
      ctx.restore();
    }

    if (now > ledgeScan) {
      scanLedges();
      ledgeScan = now + 400;
    }
    settledCtx.clearRect(0, 0, width, height);
    settledCtx.fillStyle = "rgba(255,255,255,0.96)";
    settledCtx.strokeStyle = "rgba(158,196,220,0.6)";
    settledCtx.lineWidth = 1;
    for (const ledge of ledges) {
      ledge.depth = Math.min(5, ledge.depth + seconds * 0.4);
      const box = ledge.element.getBoundingClientRect();
      const radius = Number.parseFloat(getComputedStyle(ledge.element).borderTopLeftRadius) || 0;
      // Only the flat part of the top edge, so rounded buttons look right
      const inset = Math.min(radius, box.height / 2) * 0.55;
      drawMound(settledCtx, box.left + inset, box.right - inset, box.top + 2, ledge.depth, ledge.seed);
    }
    bank = Math.min(8, bank + seconds * 0.3);
    drawMound(settledCtx, -30, width + 30, height + 1, bank, 1.7);
  }

  function start() {
    window.cancelAnimationFrame(frame);
    last = performance.now();
    frame = window.requestAnimationFrame(tick);
  }

  // No work while the tab is in the background
  function handleVisibility() {
    if (document.hidden) window.cancelAnimationFrame(frame);
    else start();
  }

  resize();
  start();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", handleVisibility);

  return () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", handleVisibility);
  };
}

export default function SnowEffect() {
  const state = useSyncExternalStore<SnowState>(subscribe, readState, () => "none");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settledRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (state !== "on") return;
    let stop = () => {};
    // Wait a moment so the snow never slows down the first page load
    const timer = window.setTimeout(() => {
      if (canvasRef.current && settledRef.current) {
        stop = runSnow(canvasRef.current, settledRef.current);
      }
    }, 1200);
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [state]);

  if (state === "none") return null;
  const on = state === "on";
  const label = on ? "Turn off snow" : "Turn on snow";

  return (
    <>
      {on && (
        <>
          {/* Settled snow stays under the header and menus; flakes fall over them */}
          <canvas ref={settledRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30" />
          <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]" />
        </>
      )}
      <button
        type="button"
        onClick={() => saveChoice(on ? "off" : "on")}
        aria-label={label}
        title={label}
        className={`floating-snow fixed bottom-[5.25rem] left-[1.375rem] z-[999995] flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white shadow-lg transition hover:scale-105 sm:bottom-[6.25rem] sm:left-8 ${
          on ? "text-[#007C91]" : "text-slate-400"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17" />
          <path d="m9.5 4 2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5M3.4 10.3l3.4-.9-.9-3.4M20.6 13.7l-3.4.9.9 3.4M20.6 10.3l-3.4-.9.9-3.4M3.4 13.7l3.4.9-.9 3.4" />
        </svg>
      </button>
    </>
  );
}
