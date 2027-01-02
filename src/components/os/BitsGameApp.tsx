import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Play, RotateCcw } from "lucide-react";

const GRID = 18;
const CELL = 24;
const SIZE = GRID * CELL; // 432
const TARGET_WORD = "ARRUDA LABS";
const BIT_QUEUE = [...TARGET_WORD]
  .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
  .join("");

type Vec2 = [number, number];

export function BitsGameApp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snakeRef = useRef<Vec2[]>([
    [6, 9],
    [5, 9],
    [4, 9],
  ]);
  const dirRef = useRef<Vec2>([1, 0]);
  const nextDirRef = useRef<Vec2>([1, 0]);
  const countRef = useRef(0);
  const bitRef = useRef<Vec2>([12, 9]);
  const timerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [running, setRunning] = useState(false);
  const [statusText, setStatusText] = useState("Jogar");
  const [decoded, setDecoded] = useState("_");
  const [currentByte, setCurrentByte] = useState("········");
  const [score, setScore] = useState(0);

  const spawnBit = useCallback(() => {
    const snake = snakeRef.current;
    let bx = 0;
    let by = 0;
    do {
      bx = Math.floor(Math.random() * GRID);
      by = Math.floor(Math.random() * GRID);
    } while (snake.some((s) => s[0] === bx && s[1] === by));
    bitRef.current = [bx, by];
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Deep obsidian board
    ctx.fillStyle = "#090807";
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Subtle dark gold grid hairlines
    ctx.strokeStyle = "rgba(245, 158, 11, 0.06)";
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL, 0);
      ctx.lineTo(i * CELL, SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL);
      ctx.lineTo(SIZE, i * CELL);
      ctx.stroke();
    }

    // Golden snake body + champagne head
    const snake = snakeRef.current;
    snake.forEach((seg, idx) => {
      const fade = Math.max(0.35, 1 - idx / Math.max(12, snake.length + 4));
      ctx.fillStyle =
        idx === 0
          ? "#FEF3C7"
          : `rgba(245, 158, 11, ${fade.toFixed(2)})`;
      ctx.fillRect(seg[0] * CELL + 2, seg[1] * CELL + 2, CELL - 4, CELL - 4);
    });

    // Luminous golden target bit (0 or 1)
    const [bx, by] = bitRef.current;
    const n = countRef.current;
    ctx.fillStyle = "rgba(245, 158, 11, 0.18)";
    ctx.fillRect(bx * CELL + 1, by * CELL + 1, CELL - 2, CELL - 2);

    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FBBF24";
    ctx.fillText(
      BIT_QUEUE[n] ?? "1",
      bx * CELL + CELL / 2,
      by * CELL + CELL / 2 + 1
    );

    setDecoded(TARGET_WORD.slice(0, n >> 3) + (n < BIT_QUEUE.length ? "_" : ""));
    setCurrentByte(BIT_QUEUE.slice(n & ~7, n).padEnd(8, "·"));
    setScore(n);
  }, []);

  const stopGame = useCallback((msg: string) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
    setStatusText(msg);
  }, []);

  const resetGame = useCallback(() => {
    snakeRef.current = [
      [6, 9],
      [5, 9],
      [4, 9],
    ];
    dirRef.current = [1, 0];
    nextDirRef.current = [1, 0];
    countRef.current = 0;
    spawnBit();
    draw();
  }, [draw, spawnBit]);

  const step = useCallback(() => {
    dirRef.current = nextDirRef.current;
    const snake = snakeRef.current;
    const [dx, dy] = dirRef.current;
    const head: Vec2 = [
      (snake[0][0] + dx + GRID) % GRID,
      (snake[0][1] + dy + GRID) % GRID,
    ];

    if (snake.some((s) => s[0] === head[0] && s[1] === head[1])) {
      stopGame(`Bateu com ${countRef.current} bits · Jogar de novo`);
      return;
    }

    snake.unshift(head);
    const [bx, by] = bitRef.current;
    if (head[0] === bx && head[1] === by) {
      countRef.current += 1;
      if (countRef.current >= BIT_QUEUE.length) {
        draw();
        stopGame("Você escreveu ARRUDA LABS! Jogar de novo");
        return;
      }
      spawnBit();
    }

    if (snake.length > 3 + (countRef.current >> 1)) {
      snake.pop();
    }
    draw();
  }, [draw, spawnBit, stopGame]);

  const turn = useCallback((dx: number, dy: number) => {
    if (timerRef.current === null) return;
    const [cx, cy] = dirRef.current;
    if (dx !== -cx || dy !== -cy) {
      nextDirRef.current = [dx, dy];
    }
  }, []);

  const startGame = () => {
    resetGame();
    setRunning(true);
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(step, 115);
  };

  useEffect(() => {
    resetGame();
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [resetGame]);

  useEffect(() => {
    const map: Record<string, Vec2> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      a: [-1, 0],
      A: [-1, 0],
      d: [1, 0],
      D: [1, 0],
      w: [0, -1],
      W: [0, -1],
      s: [0, 1],
      S: [0, 1],
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const vec = map[e.key];
      if (vec && timerRef.current !== null) {
        e.preventDefault();
        turn(vec[0], vec[1]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [turn]);

  return (
    <div className="flex h-full flex-col items-center justify-between bg-[#0B0A08] p-4 text-[#F4F4F5]">
      {/* Scoreboard */}
      <div className="flex w-full max-w-[432px] items-center justify-between border-b border-[#F59E0B]/20 pb-2.5">
        <div>
          <p className="font-mono-label text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
            Decodificado ({score}/{BIT_QUEUE.length} bits)
          </p>
          <p className="font-mono-label text-base font-bold tracking-wider text-[#FEF3C7]">
            {decoded}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono-label text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
            Byte atual
          </p>
          <p className="font-mono-label text-sm font-semibold tracking-widest text-[#FBBF24]">
            {currentByte}
          </p>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative my-3 flex min-h-0 flex-1 items-center justify-center">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          onPointerDown={(e) => {
            touchStartRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const start = touchStartRef.current;
            if (!start) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (Math.hypot(dx, dy) > 18) {
              if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0);
              else turn(0, Math.sign(dy));
            }
          }}
          className="max-h-full max-w-full rounded-xl border border-[#F59E0B]/30 shadow-[0_0_32px_rgba(245,158,11,0.12)] touch-none"
        />

        {!running && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-[#090807]/75 backdrop-blur-[2px]">
            <p className="mb-3 max-w-[260px] text-center text-xs text-[#D4D4D8]">
              Use as setas ou <span className="font-mono-label text-[#FBBF24]">WASD</span>.
              Cada 8 bits dourados decodificam uma letra de{" "}
              <strong className="text-[#FEF3C7]">ARRUDA LABS</strong>.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-xs font-bold text-[#09090B] shadow-[0_6px_24px_rgba(245,158,11,0.35)] transition hover:bg-[#FBBF24]"
            >
              {statusText === "Jogar" ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <RotateCcw className="h-3.5 w-3.5" />
              )}
              {statusText}
            </button>
          </div>
        )}
      </div>

      {/* On-screen directional controls (touch/mobile friendly) */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => turn(-1, 0)}
          aria-label="Esquerda"
          className="flex h-9 w-11 items-center justify-center rounded-lg border border-[#F59E0B]/25 bg-[#151310] text-[#FBBF24] active:bg-[#F59E0B] active:text-[#09090B]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => turn(0, -1)}
          aria-label="Cima"
          className="flex h-9 w-11 items-center justify-center rounded-lg border border-[#F59E0B]/25 bg-[#151310] text-[#FBBF24] active:bg-[#F59E0B] active:text-[#09090B]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => turn(0, 1)}
          aria-label="Baixo"
          className="flex h-9 w-11 items-center justify-center rounded-lg border border-[#F59E0B]/25 bg-[#151310] text-[#FBBF24] active:bg-[#F59E0B] active:text-[#09090B]"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => turn(1, 0)}
          aria-label="Direita"
          className="flex h-9 w-11 items-center justify-center rounded-lg border border-[#F59E0B]/25 bg-[#151310] text-[#FBBF24] active:bg-[#F59E0B] active:text-[#09090B]"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
