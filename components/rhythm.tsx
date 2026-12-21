"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationFrame, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { APP_URL, PrimaryButton, Reveal, TOKEN_FILE, Token, type Sym } from "@/components/ui";

const ROW_A: Sym[] = ["NVDAx", "TSLAx", "AAPLx", "MSFTx", "GOOGLx", "AMZNx", "METAx", "AMDx", "COINx", "PLTRx"];
const ROW_B: Sym[] = ["SPYx", "QQQx", "NFLXx", "ORCLx", "AVGOx", "JNJx", "UNHx", "XOMx", "CVXx", "USDC"];

function Row({ list, size, rowRef }: { list: Sym[]; size: number; rowRef: React.Ref<HTMLDivElement> }) {
  const items = [...list, ...list];
  return (
    <div ref={rowRef} className="flex w-max items-center gap-8 will-change-transform sm:gap-12">
      {items.map((s, i) => (
        <Token key={`${s}-${i}`} s={s} size={size} className="ring-1 ring-white/10" />
      ))}
    </div>
  );
}

/** A round dial with two rows of tokens behind it. Scrolling spins everything faster, then the dial zooms into a blur. */
export function Clock() {
  const reduce = useReducedMotion();
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  const section = useRef<HTMLElement>(null);
  const rowA = useRef<HTMLDivElement>(null);
  const rowB = useRef<HTMLDivElement>(null);
  const minute = useRef<SVGGElement>(null);
  const hour = useRef<SVGGElement>(null);
  const state = useRef({ x: 0, min: 110, mult: 1, half: [0, 0] });

  // measure one loop width once (and on resize) instead of every frame
  useEffect(() => {
    const measure = () => {
      state.current.half = [rowA.current, rowB.current].map((el) => (el?.children[el.children.length / 2] as HTMLElement | undefined)?.offsetLeft ?? 0);
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress: raw } = useScroll({ target: section, offset: ["start start", "end end"] });
  // Lenis already eases the scroll, so follow it directly
  const p = raw;

  const dialScale = useTransform(p, [0, 0.5, 0.97], [1, 1, 5]);
  const dialOpacity = useTransform(p, [0, 0.82, 0.98], [1, 1, 0]);
  const dialBlur = useTransform(p, [0.5, 0.8, 0.97], [0, 0, 14]);
  const dialFilter = useMotionTemplate`blur(${dialBlur}px)`;
  const headOpacity = useTransform(p, [0, 0.1], [1, 0]);
  const rowsOpacity = useTransform(p, [0, 0.75, 0.99], [1, 1, 0]);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const dt = Math.min(delta, 64) / 1000;
    const prog = p.get();
    const target = 1 + 25 * prog + 40 * prog * prog * prog; // calm at the top, a blur by the end
    const st = state.current;
    st.mult += (target - st.mult) * (1 - Math.exp(-dt * 4));
    const mult = st.mult;

    st.min += dt * 6 * mult;
    minute.current?.setAttribute("transform", `rotate(${st.min} 200 200)`);
    hour.current?.setAttribute("transform", `rotate(${st.min / 12} 200 200)`);

    st.x += dt * 45 * mult;
    [rowA.current, rowB.current].forEach((el, k) => {
      if (!el) return;
      const half = st.half[k];
      if (!half) return;
      const off = st.x % half;
      el.style.transform = `translate3d(${k === 0 ? -off : off - half}px,0,0)`;
    });
  });

  return (
    <section ref={section} className="relative h-[650vh] bg-[linear-gradient(180deg,#0b0b0d_0%,#0d0f10_24%,#0d0f10_76%,#0b0b0d_100%)]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ opacity: headOpacity }} className="absolute inset-x-0 top-[11vh] z-10 mx-auto max-w-3xl px-5 text-center">
          <h2 className="display text-[40px] text-white sm:text-[68px]">Every Circle runs on a clock</h2>
          <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-white/60">
            Pairs open on a timer, orders stay sealed while the round is open, and every round settles with the same
            on-chain checks.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: rowsOpacity }}
          className="absolute inset-x-0 top-[58%] -translate-y-1/2 space-y-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:space-y-20"
        >
          <Row list={ROW_A} size={104} rowRef={rowA} />
          <Row list={ROW_B} size={104} rowRef={rowB} />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 top-[58%] flex -translate-y-1/2 justify-center">
          <motion.div
            style={{ scale: dialScale, opacity: dialOpacity, filter: dialFilter }}
            className="size-[260px] will-change-[transform,filter] sm:size-[460px]"
          >
            <svg viewBox="0 0 400 400" className="size-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]" aria-hidden>
              <circle cx="200" cy="200" r="198" fill="#f3f0e8" stroke="#d9d4c6" strokeWidth="4" />
              {ticks.map((i) => {
                const major = i % 5 === 0;
                return (
                  <line
                    key={i}
                    x1="200"
                    y1={major ? 20 : 24}
                    x2="200"
                    y2={major ? 38 : 31}
                    stroke={major ? "#6b675d" : "#b8b3a4"}
                    strokeWidth={major ? 3 : 1.5}
                    transform={`rotate(${i * 6} 200 200)`}
                  />
                );
              })}
              {[["12", 200, 78], ["3", 322, 211], ["6", 200, 340], ["9", 78, 211]].map(([t, x, y]) => (
                <text key={t as string} x={x as number} y={y as number} textAnchor="middle" fontSize="34" fill="#a39e8f" fontFamily="Georgia, serif">
                  {t}
                </text>
              ))}
              <image href="/brand/sama-mark-orange.svg" x="180" y="252" width="40" height="40" opacity="0.4" />
              <g ref={hour} transform="rotate(9 200 200)">
                <line x1="200" y1="200" x2="200" y2="96" stroke="#7a766b" strokeWidth="8" strokeLinecap="round" />
              </g>
              <g ref={minute} transform="rotate(110 200 200)">
                <line x1="200" y1="226" x2="200" y2="60" stroke="#ff4a17" strokeWidth="3" strokeLinecap="round" />
              </g>
              <circle cx="200" cy="200" r="9" fill="#ff4a17" />
              <circle cx="200" cy="200" r="3.5" fill="#f3f0e8" />
            </svg>
          </motion.div>
        </div>
      </div>
      {/* dark page eases into the light sections below */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh] bg-gradient-to-b from-transparent to-[#fbfbfa]" />
    </section>
  );
}

const ARC = [1, 2, 3, 4, 5, 3, 1, 5, 2, 4];
const STEP = 17; // degrees between tiles
const SPAN = STEP * ARC.length;
const R = 520;

/** Angle of tile i once the whole ring has turned by `turn` degrees, wrapped to [-SPAN/2, SPAN/2). */
const angleOf = (i: number, turn: number) => {
  const a = (((i * STEP + turn) % SPAN) + SPAN) % SPAN;
  return a - SPAN / 2;
};

function place(el: HTMLElement, a: number) {
  const rad = (a * Math.PI) / 180;
  const x = 550 + Math.sin(rad) * R * 1.02;
  const y = 40 + (1 - Math.cos(rad)) * R * 0.95;
  const abs = Math.abs(a);
  const fade = abs < 52 ? 1 : Math.max(0, 1 - (abs - 52) / 30);
  el.style.transform = `translate(${x - 66}px, ${y}px) rotate(${a}deg)`;
  el.style.opacity = String(fade);
  el.style.filter = fade < 1 ? `blur(${(1 - fade) * 6}px)` : "none";
}

/** Tokens fanned along an arc that slowly turns clockwise, fading out low on each side. */
export function Arc() {
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const turn = useRef(0);

  useEffect(() => {
    refs.current.forEach((el, i) => el && place(el, angleOf(i, 0)));
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    turn.current += (delta / 1000) * 2.4;
    refs.current.forEach((el, i) => el && place(el, angleOf(i, turn.current)));
  });

  return (
    <section className="relative overflow-hidden bg-bg pb-40 pt-24 sm:pb-56 sm:pt-28">
      <div className="relative h-[250px] w-full sm:h-[610px]">
        <div className="absolute left-1/2 top-0 h-[640px] w-[1100px] origin-top -translate-x-1/2 scale-[0.33] sm:scale-100">
          {ARC.map((n, i) => (
            <div
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="absolute left-0 top-0 size-[132px] overflow-hidden rounded-[36px] bg-[#2a1a12] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] will-change-transform"
              style={{ opacity: 0 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/avatars/${n}.png`} alt="" className="size-full scale-[1.4] object-cover" />
            </div>
          ))}
        </div>
        {/* soft fade where the arc runs out */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      </div>

      <Reveal className="relative z-10 mx-auto -mt-16 max-w-3xl px-5 text-center sm:-mt-28">
        <h2 className="display text-[40px] text-ink sm:text-[60px]">Built for stock holders</h2>
        <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink2">
          Rotate between tokenized US stocks and ETFs wallet to wallet, with no pool in the middle.
        </p>
        <div className="mt-8 flex justify-center">
          <PrimaryButton href={APP_URL}>Launch app</PrimaryButton>
        </div>
      </Reveal>
    </section>
  );
}
