"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DOCS_URL, EASE, Token, appPath, type Sym } from "@/components/ui";

const ROWS: { n: string; title: string; body: string; cta: string; href: string; img: string; tokens: Sym[] }[] = [
  {
    n: "01",
    title: "Swap",
    body: "Sell one tokenized stock and receive another. One signature, matched in the next round.",
    cta: "Try a swap",
    href: appPath("/swap"),
    img: "swap",
    tokens: ["NVDAx", "TSLAx", "AAPLx", "MSFTx", "GOOGLx", "AMZNx", "METAx", "AMDx"],
  },
  {
    n: "02",
    title: "Circles",
    body: "Every pair has a Circle. See who is in it, when its round closes and what just matched.",
    cta: "Browse Circles",
    href: appPath("/circles"),
    img: "circles",
    tokens: ["CVXx", "XOMx", "ORCLx", "AVGOx", "JNJx", "UNHx", "NFLXx", "PLTRx"],
  },
  {
    n: "03",
    title: "Rebalance",
    body: "Set target weights with a band. Advice appears when a holding drifts past it.",
    cta: "Set targets",
    href: appPath("/rebalance"),
    img: "rebalance",
    tokens: ["SPYx", "QQQx", "USDC", "NVDAx", "AAPLx", "MSFTx", "COINx", "AMZNx"],
  },
  {
    n: "04",
    title: "Explorer",
    body: "Every round, ring and transaction, with the price snapshot it settled at.",
    cta: "Open explorer",
    href: appPath("/explorer"),
    img: "explorer",
    tokens: ["TSLAx", "NVDAx", "METAx", "GOOGLx", "AMDx", "COINx", "PLTRx", "NFLXx"],
  },
  {
    n: "05",
    title: "Developer SDK",
    body: "Build orders, follow the stream and verify rings from TypeScript. The wallet signs; the SDK never holds a key.",
    cta: "Read the docs",
    href: DOCS_URL,
    img: "sdk",
    tokens: ["AAPLx", "SPYx", "QQQx", "ORCLx", "AVGOx", "JNJx", "UNHx", "XOMx"],
  },
  {
    n: "06",
    title: "Assistant",
    body: "Ask about your holdings in plain words. It reads and proposes; you press the button.",
    cta: "Ask the assistant",
    href: appPath("/assistant"),
    img: "assistant",
    tokens: ["USDC", "MSFTx", "AMZNx", "METAx", "TSLAx", "GOOGLx", "CVXx", "AMDx"],
  },
];

function Strip({ tokens }: { tokens: Sym[] }) {
  const items = [...tokens, ...tokens];
  return (
    <div className="mt-6 w-full min-w-0 max-w-[560px] overflow-hidden sm:mt-8 [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
      <div className="anim-marquee flex w-max gap-6" style={{ animationDuration: "40s" }}>
        {items.map((s, i) => (
          <Token key={`${s}${i}`} s={s} size={68} className="ring-1 ring-white/10" />
        ))}
      </div>
    </div>
  );
}

export function Products() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(ROWS.length - 1, Math.max(0, Math.floor(v * ROWS.length))));
  });

  return (
    <section id="products" className="scroll-mt-0 bg-bg">
      <div ref={track} style={{ height: `${ROWS.length * 100}vh` }} className="relative">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-5 pb-8 pt-24">
          <div className="mx-auto w-full max-w-[1120px]">
            <div className="relative h-[580px] sm:h-[520px]">
              {ROWS.map((r, i) => {
                const on = i === active;
                return (
                  <motion.div
                    key={r.n}
                    aria-hidden={!on}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0, y: on ? 0 : i < active ? -40 : 40, filter: on ? "blur(0px)" : "blur(6px)" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    style={{ pointerEvents: on ? "auto" : "none" }}
                    className="absolute inset-0 grid grid-cols-1 items-center gap-2 lg:grid-cols-[1fr_1fr] lg:gap-16"
                  >
                    <div className="relative mx-auto aspect-square w-full max-w-[240px] sm:max-w-[480px]">
                      <div className="anim-float relative size-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/products/${r.img}.webp`}
                          alt=""
                          width={900}
                          height={900}
                          className="size-full object-contain"
                        />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h3 className="display text-[44px] text-ink sm:text-[68px]">{r.title}</h3>
                      <p className="mt-3 max-w-[30rem] text-[16px] leading-snug text-ink2 sm:mt-5 sm:text-[19px]">{r.body}</p>
                      <a
                        href={r.href}
                        target={r.href.startsWith(DOCS_URL) ? "_blank" : undefined}
                        rel="noreferrer"
                        tabIndex={on ? 0 : -1}
                        className="group mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ac px-5 text-[15px] font-semibold text-white shadow-[inset_0_-6px_12px_rgba(140,30,0,0.3)] transition-colors hover:bg-acdeep"
                      >
                        {r.cta}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </a>
                      <Strip tokens={r.tokens} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
