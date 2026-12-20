"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";
import { APP_URL, DOCS_URL, EASE, GhostButton, PrimaryButton } from "@/components/ui";

const HEAD = ["Someone wants", "what you’re selling"];

export function Hero() {
  const reduce = useReducedMotion();
  const shot = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: shot, offset: ["start end", "start 0.1"] });
  const tilt = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0.72, 1]);

  return (
    <section id="top" className="relative overflow-hidden pt-20">
      <div className="rings pointer-events-none absolute inset-x-0 top-0 h-[900px] [mask-image:radial-gradient(60%_60%_at_50%_100%,#000,transparent)]" />

      <div className="relative mx-auto max-w-[1120px] px-5 pb-14 pt-16 text-center sm:pb-16 sm:pt-24">
        <motion.a
          href={`${APP_URL}/faucet`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-card py-1 pl-1 pr-3.5 text-[13px] text-ink2 shadow-[0_1px_2px_rgba(17,17,20,0.06)] transition-colors hover:border-ac/40"
        >
          <span className="flex items-center gap-1.5 rounded-full bg-acsoft px-2.5 py-0.5 font-medium text-acdeep">
            <span className="relative flex size-1.5">
              <span className="anim-ping absolute inset-0 rounded-full bg-ac" />
              <span className="relative size-1.5 rounded-full bg-ac" />
            </span>
            Live on devnet
          </span>
          Claim test stocks and try a swap
          <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <h1 className="display mx-auto mt-8 max-w-[15ch] text-[42px] text-ink sm:max-w-none sm:text-[68px]">
          {HEAD.map((line, li) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              {line.split(" ").map((w, wi, arr) => (
                <motion.span
                  key={w + wi}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.08 + li * 0.16 + wi * 0.05, ease: EASE }}
                >
                  {w}
                  {wi < arr.length - 1 && "\u00a0"}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="mx-auto mt-6 max-w-[34rem] text-[16px] leading-[1.6] text-ink2"
        >
          SAMA is a Solana portfolio rebalancer for tokenized stocks. It finds wallets whose rebalances mirror yours and swaps xStocks like NVDAx and TSLAx directly between you, in scheduled rounds. Anything unmatched stays in your wallet.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <PrimaryButton href={APP_URL}>Launch app</PrimaryButton>
          <GhostButton href={DOCS_URL}>Read the docs</GhostButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          className="mt-8 flex items-center justify-center gap-2 text-[14px] text-ink3"
        >
          Built on
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/solana-mark.svg" alt="" className="h-3.5 w-auto" />
          <span className="font-medium text-ink2">Solana</span>
        </motion.p>
      </div>

      {/* The app, nothing else */}
      <div ref={shot} className="relative px-3 pb-20 [perspective:2000px] sm:px-6 sm:pb-24">
        <motion.div
          style={reduce ? undefined : { rotateX: tilt, scale: lift, transformOrigin: "50% 0%" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
          className="relative mx-auto max-w-[1400px]"
        >
          <div className="relative rounded-[28px] border border-line bg-card p-2 sm:p-3">
            <div className="grain relative overflow-hidden rounded-[20px] px-3 pb-0 pt-8 sm:px-16 sm:pt-14">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/shots/app-trade.webp"
                alt="SAMA trade screen: an NVDAx to TSLAx swap, the live price chart, recent matches and Circles opening soon"
                width={2400}
                height={1551}
                className="relative w-full select-none rounded-t-[12px] border border-b-0 border-white/15 shadow-[0_-10px_60px_-10px_rgba(0,0,0,0.6)] sm:rounded-t-[16px]"
                draggable={false}
              />
            </div>
          </div>
          {/* fade the bottom of the frame into the page */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] rounded-b-[28px] bg-[linear-gradient(180deg,rgba(11,11,13,0)_0%,rgba(11,11,13,0.35)_30%,rgba(11,11,13,0.72)_58%,rgba(11,11,13,0.93)_82%,#0b0b0d_100%)]" />
        </motion.div>
      </div>
    </section>
  );
}
