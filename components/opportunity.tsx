"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { Reveal, SectionHead, Token, cx } from "@/components/ui";

const T = (name: string, file: string) => ({ name, src: `/tokens/${file}.png`, round: true });
const ITEMS = [
  { name: "xStocks", src: "/brand/xstocks-mark.svg", round: false },
  { name: "Solana", src: "/brand/solana-mark.svg", round: false },
  { name: "CoinGecko", src: "/brand/coingecko-mark.svg", round: false },
  { name: "Meteora", src: "/venues/meteora.webp", round: false },
  { name: "Jupiter", src: "/venues/jupiter.webp", round: false },
  T("NVDAx", "nvdax"),
  T("TSLAx", "tslax"),
  T("AAPLx", "aaplx"),
  T("MSFTx", "msftx"),
  T("GOOGLx", "googlx"),
  T("AMZNx", "amznx"),
  T("METAx", "metax"),
  T("COINx", "coinx"),
  T("SPYx", "spyx"),
  T("QQQx", "qqqx"),
];

export function Opportunity() {
  return (
    <section className="relative">
      {/* Built on: infinite logo row */}
      <div className="pb-4 pt-12">
        <p className="px-5 text-center text-[18px] font-medium tracking-[-0.02em] text-ink">
          Built on data and programs you can check yourself
        </p>
        <div className="mt-9 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="anim-marquee flex w-max items-center gap-16 pr-16">
            {[...ITEMS, ...ITEMS].map((p, i) => (
              <li key={p.name + i} aria-hidden={i >= ITEMS.length} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt="" className={p.round ? "size-9 rounded-full object-cover" : "size-9 rounded-[9px] object-contain"} />
                <span className="whitespace-nowrap text-[26px] font-semibold tracking-[-0.04em] text-ink/85">{p.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The problem */}
      <div>
        <div className="mx-auto max-w-[1120px] px-5 py-24 sm:py-28">
          <SectionHead
            eyebrow="The problem"
            title={
              <>
                Moving between two stocks
                <br />
                shouldn&apos;t cost you two spreads
              </>
            }
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <PoolRoute />
            </Reveal>
            <Reveal delay={0.08}>
              <SamaRoute />
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}

function Node({ s, label, dim }: { s: "NVDAx" | "TSLAx" | "USDC"; label: string; dim?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-2">
      <span
        className={cx(
          "grid size-14 place-items-center rounded-[16px] bg-wash2",
          "",
        )}
      >
        <Token s={s} size={32} />
      </span>
      <span className="text-[12px] font-medium text-ink2">{label}</span>
    </span>
  );
}

function Toll() {
  return (
    <span className="relative flex flex-1 items-center">
      <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,#5c5b57_0_5px,transparent_5px_10px)]" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+18px)] whitespace-nowrap rounded-full bg-neg/15 px-2 py-0.5 text-[11px] font-medium text-neg">
        Spread
      </span>
    </span>
  );
}

const CARD = "relative flex h-full flex-col rounded-[28px] p-7 sm:p-9";

function Panel({ children }: { children: React.ReactNode }) {
  return <div className="mt-8 flex h-[132px] items-center rounded-[20px] bg-black/30 px-5">{children}</div>;
}

function Points({ items, good }: { items: string[]; good?: boolean }) {
  return (
    <ul className="mt-7 space-y-3 text-[15px] text-ink2">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span
            className={cx(
              "mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full",
              good ? "bg-ac text-white" : "bg-neg/15 text-neg",
            )}
          >
            {good ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
          </span>
          <span className={good ? "text-ink" : undefined}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function PoolRoute() {
  return (
    <div className={cx(CARD, "bg-white/[0.04]")}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">Through a pool</h3>
        <span className="text-[13px] text-ink3">Two swaps</span>
      </div>
      <p className="mt-3 max-w-[30rem] text-[15px] leading-relaxed text-ink2">
        A rotation usually goes through USDC. Each leg is sold to a pool or a market maker and priced by whoever holds the liquidity.
      </p>
      <Panel>
        <div className="flex w-full items-start gap-2">
          <Node s="NVDAx" label="NVDAx" dim />
          <span className="mt-7 flex flex-1">
            <Toll />
          </span>
          <Node s="USDC" label="USDC" dim />
          <span className="mt-7 flex flex-1">
            <Toll />
          </span>
          <Node s="TSLAx" label="TSLAx" dim />
        </div>
      </Panel>
      <Points
        items={[
          "Every leg pays a spread",
          "Liquidity for one stock is split across issuers",
          "Tokens trade all week while the exchange underneath is closed",
        ]}
      />
    </div>
  );
}

function SamaRoute() {
  const reduce = useReducedMotion();
  return (
    <div className={cx(CARD, "bg-[linear-gradient(180deg,rgba(255,74,23,0.14),rgba(255,74,23,0.04)_60%,rgba(255,255,255,0.03))]")}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">With SAMA</h3>
        <span className="text-[13px] font-medium text-acdeep">One settlement</span>
      </div>
      <p className="mt-3 max-w-[30rem] text-[15px] leading-relaxed text-ink2">
        SAMA finds the wallet that wants the other side. One Solana transaction settles every leg at a CoinGecko reference price.
      </p>
      <Panel>
        <div className="flex w-full items-start gap-3">
          <span className="flex flex-col items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatars/2.png" alt="" className="size-14 rounded-[16px] object-cover" />
            <span className="text-[12px] font-medium text-ink2">Has NVDAx</span>
          </span>

          <span className="relative h-14 flex-1">
            <span className="absolute inset-x-0 top-[12px] h-px bg-ac/30" />
            <span className="absolute inset-x-0 top-[44px] h-px bg-ac/30" />
            {!reduce && (
              <>
                <motion.span
                  className="absolute top-[12px] w-[22px] -translate-x-1/2 -translate-y-1/2"
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.8 }}
                >
                  <Token s="NVDAx" size={22} className="ring-2 ring-card" />
                </motion.span>
                <motion.span
                  className="absolute top-[44px] w-[22px] -translate-x-1/2 -translate-y-1/2"
                  animate={{ left: ["100%", "0%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.8 }}
                >
                  <Token s="TSLAx" size={22} className="ring-2 ring-card" />
                </motion.span>
              </>
            )}
            <span className="absolute left-1/2 top-[28px] z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ac px-3 py-1 text-[11px] font-semibold text-white">
              One reference price
            </span>
          </span>

          <span className="flex flex-col items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatars/4.png" alt="" className="size-14 rounded-[16px] object-cover" />
            <span className="text-[12px] font-medium text-ink2">Has TSLAx</span>
          </span>
        </div>
      </Panel>
      <Points
        good
        items={["The other side of your rebalance, found for you", "Every leg settles in one transaction", "Each ring checkable on-chain; anything unmatched stays in your wallet"]}
      />
    </div>
  );
}
