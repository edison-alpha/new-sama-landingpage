"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Clock3, Radio, User, Users, Wallet, Zap } from "lucide-react";
import { EASE, Reveal, SectionHead, Token, TokenStack, cx, type Sym } from "@/components/ui";

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 pb-24 sm:pb-28">
      <div className="mx-auto max-w-[1120px] px-5">
        <SectionHead
          eyebrow="SAMA features"
          title={
            <>
              More ways to match
              <br />
              One ring to settle
            </>
          }
          lead="Bring stock-to-stock swaps, rebalancing and leftover routing into one flow. Follow every round from your dashboard."
        />

        <div className="mt-16 space-y-5">
          <Reveal>
            <RingCard />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.7fr_1fr]">
            <div className="flex flex-col gap-5">
              <Reveal>
                <HubCard />
              </Reveal>
              <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
                <Reveal className="h-full">
                  <PriceCard />
                </Reveal>
                <Reveal className="h-full" delay={0.06}>
                  <AtomicCard />
                </Reveal>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <Reveal delay={0.06}>
                <MinimumCard />
              </Reveal>
              <Reveal delay={0.1} className="flex-1">
                <CirclesCard />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const shell = "relative h-full overflow-hidden rounded-[26px] border border-line bg-card";
const h3 = "text-[26px] font-[520] leading-[1.15] tracking-[-0.04em] text-ink sm:text-[30px]";
const small = "mt-4 text-[13.5px] leading-snug tracking-[-0.005em] text-ink3";
const body = "text-[16px] leading-[1.65] tracking-[-0.01em] text-ink2 sm:text-[17px]";
const tileBox = "grid place-items-center rounded-[20px] border border-line bg-card shadow-[0_1px_2px_rgba(17,17,20,0.04)]";

/* ---------- dotted globe, drawn on a canvas and turning slowly ---------- */

function DottedGlobe({
  className,
  dot = "17,17,20",
  alpha = 0.32,
  step = 5.2,
  speed = 0.06,
  tilt = 0.32,
}: {
  className?: string;
  dot?: string;
  alpha?: number;
  step?: number;
  speed?: number;
  tilt?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const pts: [number, number, number][] = [];
    for (let lat = -84; lat <= 84; lat += step) {
      const r = Math.cos((lat * Math.PI) / 180);
      const n = Math.max(6, Math.round((360 / step) * r));
      for (let i = 0; i < n; i++) {
        const lon = (i / n) * Math.PI * 2;
        const la = (lat * Math.PI) / 180;
        pts.push([Math.cos(la) * Math.cos(lon), Math.sin(la), Math.cos(la) * Math.sin(lon)]);
      }
    }

    let raf = 0;
    let visible = true;
    let rot = 0;
    const draw = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (cv.width !== w * dpr) {
        cv.width = w * dpr;
        cv.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) / 2 - 2;
      const cx = w / 2;
      const cy = h / 2;
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      for (const [x0, y0, z0] of pts) {
        const x1 = x0 * cr - z0 * sr;
        const z1 = x0 * sr + z0 * cr;
        const y2 = y0 * ct - z1 * st;
        const z2 = y0 * st + z1 * ct;
        if (z2 < 0) continue;
        ctx.fillStyle = `rgba(${dot},${(alpha * (0.25 + 0.75 * z2)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx + x1 * R, cy - y2 * R, 0.6 + z2 * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = () => {
      if (visible) {
        rot += speed * 0.016;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);
    const onResize = () => draw();
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", onResize);
    };
  }, [dot, alpha, step, speed, tilt, reduce]);

  return <canvas ref={ref} aria-hidden className={cx("block", className)} />;
}

/* ---------- 1. Ring matching: wallets pinned on a dotted globe, tokens travelling the ring ---------- */

const RING_PATH = "M 30 150 A 230 105 0 1 1 490 150 A 230 105 0 1 1 30 150";
const RING: { w: number; s: Sym; x: number; y: number }[] = [
  { w: 1, s: "NVDAx", x: 260, y: 45 },
  { w: 2, s: "TSLAx", x: 490, y: 150 },
  { w: 3, s: "AAPLx", x: 260, y: 255 },
  { w: 4, s: "MSFTx", x: 30, y: 150 },
];

function RingCard() {
  const reduce = useReducedMotion();
  return (
    <div className={cx(shell, "grid min-h-[460px] lg:grid-cols-[1fr_1.15fr]")}>
      <div className="relative z-10 flex flex-col justify-center p-8 sm:p-10">
        <h3 className="text-[34px] font-[520] leading-[1.1] tracking-[-0.045em] text-ink sm:text-[40px]">
          Ring matching,
          <br />
          wallet to wallet
        </h3>
        <p className={cx(body, "mt-5 max-w-[30rem]")}>
          Two wallets that want each other&apos;s stock make a pair. When there is no direct pair, SAMA closes a ring of up
          to four wallets, so each one gives what the next one wants.
        </p>
        <div className="mt-7 grid max-w-[34rem] grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[16px] border border-line px-4 py-3">
            <p className="text-[13.5px] text-ink3">You sell</p>
            <div className="mt-1.5 flex items-center gap-2.5">
              <TokenStack list={["NVDAx", "AAPLx", "MSFTx", "AMZNx", "METAx"]} size={22} />
              <span className="text-[15px] font-medium tracking-[-0.01em]">Listed stocks</span>
            </div>
          </div>
          <div className="rounded-[16px] border border-line px-4 py-3">
            <p className="text-[13.5px] text-ink3">You receive</p>
            <div className="mt-1.5 flex items-center gap-2.5">
              <Token s="TSLAx" size={22} />
              <span className="text-[15px] font-medium tracking-[-0.01em]">The stock you chose</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative min-h-[360px] overflow-hidden">
        <DottedGlobe className="absolute -right-[18%] top-[-12%] size-[640px] max-w-none" step={4.2} alpha={0.36} />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[520px] -translate-x-1/2 -translate-y-1/2 scale-[0.6] sm:scale-90 xl:scale-100">
          <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 520 300" fill="none">
            <path d={RING_PATH} stroke="#ff4a17" strokeOpacity="0.25" strokeWidth="1.5" />
            <path d={RING_PATH} stroke="#ff4a17" strokeWidth="1.5" className="anim-dash" strokeOpacity="0.8" />
          </svg>
          {!reduce &&
            RING.map((r, i) => (
              <span
                key={r.s}
                className="ring-travel absolute left-0 top-0"
                style={{ offsetPath: `path("${RING_PATH}")`, animationDelay: `${-i * 4.5 - 2.25}s` }}
              >
                <Token s={r.s} size={26} className="shadow-[0_6px_14px_-4px_rgba(0,0,0,0.35)] ring-2 ring-card" />
              </span>
            ))}
          {RING.map((r) => (
            <span
              key={r.w}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: r.x, top: r.y }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/avatars/${r.w}.png`}
                alt=""
                className="size-14 rounded-full border-4 border-card bg-wash object-cover shadow-[0_10px_24px_-8px_rgba(17,17,20,0.35)]"
              />
            </span>
          ))}
          <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
            <span className={cx(tileBox, "size-[76px] rounded-[22px] shadow-[0_18px_40px_-16px_rgba(255,74,23,0.55)]")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/sama-mark-orange.svg" alt="" className="h-8 w-auto" />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. One order, many counterparties ---------- */

const W = 800;
const HUB = { x: 400, y: 130 };
const HUB_NODES = [
  { x: 30, y: 70, fade: true },
  { x: 30, y: 190, fade: true },
  { x: 150, y: 70 },
  { x: 150, y: 190 },
  { x: 270, y: 130 },
  { x: 530, y: 130 },
  { x: 650, y: 70 },
  { x: 650, y: 190 },
  { x: 770, y: 70, fade: true },
  { x: 770, y: 190, fade: true },
];
const HUB_LINES = [
  "M150 70 H215 V130 H270",
  "M150 190 H215 V130",
  "M30 70 H150",
  "M30 190 H150",
  "M270 130 H400",
  "M400 130 H530",
  "M530 130 H590 V70 H650",
  "M590 130 V190 H650",
  "M650 70 H770",
  "M650 190 H770",
  "M330 130 V40 Q330 30 340 30 H390 Q400 30 400 20 V-10",
  "M470 130 V230 Q470 240 460 240 H410 Q400 240 400 250 V280",
];

function HubCard() {
  return (
    <div className={cx(shell, "flex flex-col p-7")}>
      <h3 className={h3}>One order, many counterparties</h3>
      <div className="relative -mx-7 my-6 h-[260px] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <svg className="absolute inset-0 size-full" viewBox={`0 0 ${W} 260`} preserveAspectRatio="xMidYMid meet" fill="none">
          {HUB_LINES.map((d, i) => (
            <path key={i} d={d} stroke="#3d3c39" strokeWidth="1.2" />
          ))}
          <path d="M150 70 H215 V130 H270 H400" stroke="#ff4a17" strokeWidth="1.6" className="anim-dash" />
          <path d="M400 130 H530 H590 V190 H650" stroke="#ff4a17" strokeWidth="1.6" className="anim-dash" />
          {HUB_NODES.map((n, i) => (
            <foreignObject key={i} x={n.x - 40} y={n.y - 40} width="80" height="80">
              <div className={cx(tileBox, "size-[80px]", n.fade && "opacity-60")}>
                <User className="size-7 fill-[#5c5b57] text-[#5c5b57]" />
              </div>
            </foreignObject>
          ))}
          <foreignObject x={HUB.x - 58} y={HUB.y - 58} width="116" height="116">
            <div className={cx(tileBox, "size-[116px] rounded-[28px] shadow-[0_20px_44px_-18px_rgba(255,74,23,0.55)]")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/sama-mark-orange.svg" alt="" className="h-11 w-auto" />
            </div>
          </foreignObject>
        </svg>
      </div>
      <p className={cx(body, "max-w-[42rem]")}>
        Your order joins every other order in the round. The matcher looks across all of them at once, so a swap with no
        direct partner can still close through a ring.
      </p>
    </div>
  );
}

/* ---------- 3. Your minimum, enforced ---------- */

function MinimumCard() {
  return (
    <div className={cx(shell, "flex flex-col p-7")}>
      <h3 className={h3}>Your minimum, enforced</h3>
      <div className="relative my-6 flex h-[170px] items-center justify-center">
        <svg className="absolute inset-x-0 top-[-30px] mx-auto h-[260px] w-[380px]" viewBox="0 0 380 260" fill="none">
          <path d="M20 260 A170 170 0 0 1 360 260" stroke="#2c2b29" />
          <path d="M80 260 A110 110 0 0 1 300 260" stroke="#2c2b29" />
        </svg>
        <div className="relative flex items-center gap-2 sm:gap-4">
          <span className={cx(tileBox, "size-[80px] rounded-[22px] sm:size-[100px] sm:rounded-[26px]")}>
            <Token s="NVDAx" size={60} />
          </span>
          <span className="h-px w-3 bg-[#3d3c39]" />
          <motion.span
            className={cx(tileBox, "size-11 rounded-[13px] text-ac")}
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight className="size-5" />
          </motion.span>
          <span className="h-px w-3 bg-[#3d3c39]" />
          <span className={cx(tileBox, "size-[80px] rounded-[22px] sm:size-[100px] sm:rounded-[26px]")}>
            <Token s="TSLAx" size={60} />
          </span>
        </div>
      </div>
      <p className={body}>The program checks your minimum receive at settlement. A fill below it does not go through.</p>
    </div>
  );
}

/* ---------- 4. One reference price ---------- */

const PRICE_TOKENS: { s: Sym; x: number; y: number }[] = [
  { s: "NVDAx", x: 40, y: 78 },
  { s: "TSLAx", x: 120, y: 52 },
  { s: "AAPLx", x: 200, y: 30 },
  { s: "MSFTx", x: 280, y: 52 },
  { s: "AMZNx", x: 360, y: 78 },
];

function PriceCard() {
  return (
    <div className={cx(shell, "flex flex-col p-7")}>
      <h3 className={h3}>One reference price</h3>
      <div className="relative mx-auto my-4 aspect-[400/330] w-full max-w-[400px]">
        <svg className="absolute inset-0 size-full" viewBox="0 0 400 330" fill="none">
          {PRICE_TOKENS.map((t) => (
            <g key={t.s}>
              <path
                d={`M${t.x} ${t.y + 30} V170 Q${t.x} 200 ${t.x + (200 - t.x) * 0.25} 200 H200 V240`}
                stroke="#5a2a1c"
                strokeWidth="1.6"
              />
              <path
                d={`M${t.x} ${t.y + 30} V170 Q${t.x} 200 ${t.x + (200 - t.x) * 0.25} 200 H200 V240`}
                stroke="#ff4a17"
                strokeWidth="1.6"
                className="anim-dash"
                strokeOpacity="0.7"
              />
            </g>
          ))}
          {PRICE_TOKENS.map((t, i) => (
            <foreignObject key={t.s} x={t.x - 30} y={t.y - 30} width="60" height="60">
              <motion.div
                className={cx(tileBox, "size-[60px] rounded-[18px]")}
                initial={{ y: -8, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}
              >
                <Token s={t.s} size={34} />
              </motion.div>
            </foreignObject>
          ))}
          <foreignObject x="155" y="238" width="90" height="90">
            <div className={cx(tileBox, "size-[90px] flex-col gap-1 rounded-[24px]")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/coingecko-mark.svg" alt="" className="size-9" />
              <span className="text-[10.5px] font-semibold text-ink2">Snapshot</span>
            </div>
          </foreignObject>
        </svg>
      </div>
      <p className={small}>One CoinGecko snapshot, posted after the round seals, prices every leg.</p>
    </div>
  );
}

/* ---------- 5. All legs or none ---------- */

const LEGS: { from: Sym; to: Sym; w: number }[] = [
  { from: "NVDAx", to: "TSLAx", w: 1 },
  { from: "TSLAx", to: "AAPLx", w: 2 },
  { from: "AAPLx", to: "NVDAx", w: 3 },
];

/** Round icon badge used for small status glyphs. */
function Badge({ children, tone = "ac" }: { children: React.ReactNode; tone?: "ac" | "pos" | "mute" }) {
  return (
    <span
      className={cx(
        "grid size-7 shrink-0 place-items-center rounded-full",
        tone === "ac" && "bg-ac/15 text-ac",
        tone === "pos" && "bg-pos/15 text-pos",
        tone === "mute" && "bg-white/[0.06] text-ink3",
      )}
    >
      {children}
    </span>
  );
}

function AtomicCard() {
  const reduce = useReducedMotion();
  // 0..3 = legs checked so far, 4 = settled; loops
  const [step, setStep] = useState(reduce ? 4 : 0);
  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setStep((v) => (v >= 5 ? 0 : v + 1)), step === 4 ? 2200 : step === 5 ? 500 : 800);
    return () => clearTimeout(id);
  }, [step, reduce]);
  const done = step >= 4 && step < 5;

  return (
    <div className={cx(shell, "flex flex-col p-7")}>
      <h3 className={h3}>All legs or none</h3>

      <div className="relative my-4">
        <div className="rounded-[20px] border border-line bg-wash p-3">
          <ul className="space-y-2">
            {LEGS.map((l, i) => {
              const ok = step > i && step < 5;
              return (
                <li
                  key={l.w}
                  className={cx(
                    "flex items-center gap-3 rounded-[14px] border px-3 py-2.5 transition-colors duration-500",
                    ok ? "border-pos/30 bg-pos/[0.06]" : "border-line bg-card",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/avatars/${l.w}.png`} alt="" className="size-8 rounded-full object-cover" />
                  <span className="flex min-w-0 flex-1 items-center gap-1.5 text-[13.5px] font-medium">
                    <Token s={l.from} size={18} />
                    <ArrowRight className="size-3.5 text-ink3" />
                    <Token s={l.to} size={18} />
                  </span>
                  <Badge tone={ok ? "pos" : "mute"}>
                    {ok ? <Check className="size-3.5" strokeWidth={3} /> : <Clock3 className="size-3.5" />}
                  </Badge>
                </li>
              );
            })}
          </ul>

          <div
            className={cx(
              "mt-3 flex items-center justify-between rounded-[14px] px-3.5 py-3 transition-colors duration-500",
              done ? "bg-pos/15" : "bg-white/[0.04]",
            )}
          >
            <span className="flex items-center gap-2.5 text-[13.5px] font-semibold">
              <Badge tone={done ? "pos" : "ac"}>{done ? <Check className="size-3.5" strokeWidth={3} /> : <Zap className="size-3.5" />}</Badge>
              settle_ring
            </span>
            <span className={cx("text-[13px] font-semibold", done ? "text-pos" : "text-ink3")}>
              {done ? "Final" : `${Math.min(step, 3)}/3 checked`}
            </span>
          </div>
        </div>
      </div>
      <p className={small}>Every leg moves in one Solana transaction. If a check fails, nothing moves.</p>

    </div>
  );
}

/* ---------- 6. Circles: tall card with an orange globe ---------- */

const CIRCLES: { a: Sym; b: Sym; t: number; x: string; y: string }[] = [
  { a: "CVXx", b: "XOMx", t: 38, x: "38%", y: "6%" },
  { a: "ORCLx", b: "AVGOx", t: 103, x: "40%", y: "26%" },
  { a: "AMDx", b: "UNHx", t: 233, x: "8%", y: "40%" },
];

function useTick() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return n;
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const CIRCLE_FEATURES = [
  { icon: Users, t: "Live members" },
  { icon: Clock3, t: "Round timer" },
  { icon: Radio, t: "Recent matches" },
  { icon: Wallet, t: "One-tap join" },
  { icon: Zap, t: "Agents fill gaps" },
];

function CirclesCard() {
  const tick = useTick();
  return (
    <div className={cx(shell, "flex flex-col")}>
      <div className="p-7">
        <h3 className={h3}>
          Circles for every pair
          <br />
          Busy or opening soon
        </h3>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3 text-[15.5px] text-ink">
          {CIRCLE_FEATURES.map(({ icon: Icon, t }) => (
            <li key={t} className="flex items-center gap-2.5">
              <Badge>
                <Icon className="size-3.5" />
              </Badge>
              {t}
            </li>
          ))}
        </ul>
        <p className={small}>One Circle per pair, so every round has more wallets to match.</p>
      </div>

      <div className="relative mt-auto h-[190px] overflow-hidden">
        <div className="absolute left-1/2 top-[30%] size-[560px] -translate-x-1/2 overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_20%,#ffb07a,#ff6a2b_40%,#ff4a17_65%,#d63a0c)]">
          <DottedGlobe className="size-full" dot="255,255,255" alpha={0.7} step={4.5} speed={0.1} tilt={0.5} />
        </div>
        {CIRCLES.map((c, i) => {
          const left = Math.max(0, c.t - (tick % (c.t + 1)));
          return (
            <motion.div
              key={c.a}
              className="absolute flex items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-card py-1 pl-1 pr-2 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.4)]"
              style={{ left: c.x, top: c.y }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
            >
              <TokenStack list={[c.a, c.b]} size={16} />
              <span className="text-[11.5px] font-semibold">
                {c.a} ↔ {c.b}
              </span>
              <span className="rounded-[6px] bg-acsoft px-1.5 text-[10.5px] font-semibold tabular-nums text-acdeep">
                {mmss(left)}
              </span>
            </motion.div>
          );
        })}
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-center gap-2.5 rounded-full bg-card px-3 py-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/solana-mark.svg" alt="" className="h-4 w-auto" />
          <span className="text-[13px] font-medium text-ink">Built on Solana</span>
        </div>
      </div>
    </div>
  );
}
