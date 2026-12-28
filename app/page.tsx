"use client";

import { useMemo, useState } from "react";

const CONFETTI = [
  { left: "6%", delay: "0s", duration: "7.2s", sway: "28px", color: "#f6c453", shape: "rect" },
  { left: "14%", delay: "1.1s", duration: "8.4s", sway: "-22px", color: "#f28b82", shape: "circle" },
  { left: "22%", delay: "0.4s", duration: "6.8s", sway: "18px", color: "#fff4d6", shape: "rect" },
  { left: "31%", delay: "2.2s", duration: "9s", sway: "-30px", color: "#c9a4ff", shape: "circle" },
  { left: "39%", delay: "0.8s", duration: "7.6s", sway: "24px", color: "#ffb4a2", shape: "rect" },
  { left: "48%", delay: "1.8s", duration: "8s", sway: "-16px", color: "#ffe08a", shape: "circle" },
  { left: "57%", delay: "0.2s", duration: "6.4s", sway: "32px", color: "#f6c453", shape: "rect" },
  { left: "66%", delay: "2.6s", duration: "8.8s", sway: "-20px", color: "#ffd6e0", shape: "circle" },
  { left: "74%", delay: "1.4s", duration: "7.1s", sway: "14px", color: "#fff4d6", shape: "rect" },
  { left: "83%", delay: "0.6s", duration: "9.2s", sway: "-26px", color: "#c9a4ff", shape: "circle" },
  { left: "91%", delay: "2s", duration: "7.8s", sway: "20px", color: "#f28b82", shape: "rect" },
  { left: "3%", delay: "3.1s", duration: "8.2s", sway: "12px", color: "#ffe08a", shape: "circle" },
] as const;

const BALLOONS = [
  { left: "8%", color: "#f6c453", delay: "0s", size: 72 },
  { left: "18%", color: "#f28b82", delay: "0.6s", size: 54 },
  { right: "14%", color: "#c9a4ff", delay: "0.3s", size: 68 },
  { right: "6%", color: "#ffd6e0", delay: "1s", size: 48 },
] as const;

export default function Home() {
  const [lit, setLit] = useState(true);
  const [bursts, setBursts] = useState(0);
  const year = 2026;

  const burstPieces = useMemo(
    () =>
      Array.from({ length: bursts * 18 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        delay: `${(index % 6) * 0.05}s`,
        color: ["#f6c453", "#fff4d6", "#f28b82", "#c9a4ff", "#ffb4a2"][index % 5],
      })),
    [bursts],
  );

  function blowOut() {
    setLit(false);
    setBursts((count) => count + 1);
  }

  return (
    <div className="relative flex min-h-full flex-1 overflow-hidden bg-[#1a1024] text-[#fff8ee]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(246,196,83,0.28), transparent 46%), radial-gradient(ellipse at 80% 80%, rgba(194,120,180,0.22), transparent 40%), radial-gradient(ellipse at 12% 90%, rgba(120,80,180,0.25), transparent 36%)",
        }}
      />

      {CONFETTI.map((piece) => (
        <span
          key={`${piece.left}-${piece.delay}`}
          aria-hidden
          className="pointer-events-none absolute top-0 z-10"
          style={{
            left: piece.left,
            width: piece.shape === "rect" ? 10 : 8,
            height: piece.shape === "rect" ? 16 : 8,
            borderRadius: piece.shape === "circle" ? 999 : 2,
            background: piece.color,
            animation: `confetti-fall ${piece.duration} linear ${piece.delay} infinite`,
            ["--sway" as string]: piece.sway,
          }}
        />
      ))}

      {burstPieces.map((piece) => (
        <span
          key={`burst-${piece.id}`}
          aria-hidden
          className="pointer-events-none absolute top-0 z-10 h-2.5 w-2.5 rounded-sm"
          style={{
            left: piece.left,
            background: piece.color,
            animation: `confetti-fall 3.4s linear ${piece.delay} 1 both`,
            ["--sway" as string]: indexSway(piece.id),
          }}
        />
      ))}

      {BALLOONS.map((balloon) => (
        <span
          key={balloon.color + balloon.size}
          aria-hidden
          className="pointer-events-none absolute bottom-[-8%] z-0 hidden sm:block"
          style={{
            left: "left" in balloon ? balloon.left : undefined,
            right: "right" in balloon ? balloon.right : undefined,
            animation: `drift 5.5s ease-in-out ${balloon.delay} infinite`,
          }}
        >
          <span
            className="block rounded-[50%]"
            style={{
              width: balloon.size,
              height: balloon.size * 1.2,
              background: `radial-gradient(circle at 30% 30%, #fff8ee, ${balloon.color} 42%, ${balloon.color})`,
              boxShadow: "inset -8px -10px 0 rgba(0,0,0,0.08)",
            }}
          />
          <span className="mx-auto block h-16 w-px bg-[#fff8ee]/40" />
        </span>
      ))}

      <main className="relative z-20 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-8 text-center">
        <p
          className="mb-6 rounded-full border border-[#f6c453]/40 bg-[#f6c453]/10 px-4 py-1.5 text-xs font-medium tracking-[0.22em] text-[#f6c453] uppercase"
          style={{ animation: "rise 0.7s ease both" }}
        >
          December 28, {year}
        </p>
        <h1
          className="font-display text-5xl leading-[0.95] font-medium tracking-tight text-[#fff8ee] sm:text-6xl"
          style={{ animation: "rise 0.9s ease both" }}
        >
          Happy Birthday,
          <span className="mt-2 block text-[#f6c453]">Harkitat</span>
        </h1>
        <p
          className="mt-5 max-w-md text-base leading-7 text-[#fff8ee]/80 sm:text-lg sm:leading-8"
          style={{ animation: "rise 1.1s ease both" }}
        >
          Today is yours. May the year ahead be full of good work, loud
          laughter, and the kind of luck that finds you on purpose.
        </p>

        <button
          type="button"
          onClick={blowOut}
          disabled={!lit}
          className="mt-6 rounded-full bg-[#f6c453] px-7 py-3 text-sm font-semibold tracking-wide text-[#1a1024] transition hover:bg-[#ffd56a] disabled:cursor-default disabled:bg-[#fff8ee]/15 disabled:text-[#fff8ee]"
        >
          {lit ? "Blow out the candles" : "Wish made"}
        </button>
        {!lit ? (
          <p className="mt-3 text-sm tracking-wide text-[#f6c453]">
            The candles are out. Happy birthday, Harkitat.
          </p>
        ) : null}

        <Cake lit={lit} />
      </main>
    </div>
  );
}

function indexSway(index: number) {
  return index % 2 === 0 ? "36px" : "-36px";
}

function Cake({ lit }: { lit: boolean }) {
  return (
    <div
      className="mt-6 flex flex-col items-center"
      style={{ animation: "rise 1.2s ease both" }}
    >
      <div className="flex items-end gap-4">
        {[0, 1, 2, 3, 4].map((candle) => (
          <span key={candle} className="flex flex-col items-center">
            <span
              className="mb-1 h-4 w-3 rounded-full"
              style={{
                background: lit
                  ? "radial-gradient(circle at 50% 40%, #fff6c8, #f6c453 45%, #e07a3d 80%)"
                  : "transparent",
                boxShadow: lit ? "0 0 14px 4px rgba(246,196,83,0.7)" : "none",
                animation: lit ? "flame 0.35s ease-in-out infinite" : undefined,
                opacity: lit ? 1 : 0,
                transition: "opacity 0.4s ease",
              }}
            />
            <span className="h-8 w-1.5 rounded-sm bg-[#fff4d6]" />
          </span>
        ))}
      </div>
      <div className="relative mt-1 h-16 w-56 rounded-t-3xl bg-[#f28b82] shadow-[inset_0_8px_0_#ffd0cb]">
        <span className="absolute inset-x-6 top-5 h-2 rounded-full bg-[#fff8ee]/70" />
      </div>
      <div className="h-20 w-72 rounded-b-3xl rounded-t-md bg-[#c45c6a] shadow-[inset_0_-12px_0_rgba(0,0,0,0.08)]">
        <span className="mx-auto mt-4 block h-2 w-40 rounded-full bg-[#fff8ee]/50" />
        <span className="mx-auto mt-3 block h-2 w-28 rounded-full bg-[#f6c453]/80" />
      </div>
      <p className="sr-only">{lit ? "Birthday cake with lit candles" : "Birthday cake with candles blown out"}</p>
    </div>
  );
}
