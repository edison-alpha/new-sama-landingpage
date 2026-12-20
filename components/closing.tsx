"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import { APP_URL, DOCS_URL, EASE } from "@/components/ui";

const COLUMNS = [
  {
    h: "Product",
    l: [
      ["Swap", `${APP_URL}/swap`],
      ["Circles", `${APP_URL}/circles`],
      ["Rebalance", `${APP_URL}/rebalance`],
      ["Target", `${APP_URL}/target`],
      ["Markets", `${APP_URL}/markets`],
      ["Assistant", `${APP_URL}/assistant`],
    ],
  },
  {
    h: "Network",
    l: [
      ["Explorer", `${APP_URL}/explorer`],
      ["Matching", `${APP_URL}/matching`],
      ["Activity", `${APP_URL}/activity`],
      ["Faucet", `${APP_URL}/faucet`],
    ],
  },
  {
    h: "Developers",
    l: [
      ["Docs", DOCS_URL],
      ["Matching rules", `${DOCS_URL}/matching/`],
      ["Setup", `${DOCS_URL}/setup/`],
      ["TypeScript SDK", DOCS_URL],
    ],
  },
  {
    h: "Guides",
    l: [
      ["Solana rebalancing", "/solana-portfolio-rebalancing"],
      ["What is rebalancing", "/what-is-portfolio-rebalancing"],
      ["Rebalancing bands", "/rebalancing-bands-explained"],
      ["Tokenized stocks", "/tokenized-stocks-on-solana"],
      ["Swap xStocks", "/swap-tokenized-stocks-solana"],
      ["Bahasa Indonesia", "/rebalance-portofolio-saham-solana"],
    ],
  },
  {
    h: "Resources",
    l: [
      ["Security", `${DOCS_URL}/security/`],
      ["Limitations", `${DOCS_URL}/limitations/`],
      ["Help", `${DOCS_URL}/help`],
      ["Contact", "mailto:support@samafi.xyz"],
    ],
  },
];

export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rise = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#ff5a1f_0%,#ff4a17_35%,#e4380a_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_15%_55%,rgba(255,170,110,0.4),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[linear-gradient(180deg,#0b0b0d_0%,rgba(11,11,13,0.97)_10%,rgba(11,11,13,0.9)_20%,rgba(11,11,13,0.78)_30%,rgba(11,11,13,0.62)_42%,rgba(11,11,13,0.45)_54%,rgba(11,11,13,0.3)_65%,rgba(11,11,13,0.17)_76%,rgba(11,11,13,0.07)_88%,transparent_100%)]" />

      <div className="relative mx-auto max-w-[1360px]">
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/10 to-white/25" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/10 to-white/25" />
        {/* Call to action + links */}
        <div className="grid gap-14 px-6 pb-20 pt-56 sm:px-10 sm:pt-80 lg:grid-cols-[0.8fr_1.6fr] lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="display max-w-[12ch] text-[44px] sm:text-[60px]">Rotate your next stock in one signature</h2>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-white/80">
              SAMA runs on Solana devnet today. Claim test stocks from the faucet and try a swap end to end.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={APP_URL}
                className="group inline-flex h-12 items-center gap-1.5 rounded-full bg-card px-6 text-[15px] font-semibold text-acdeep shadow-[0_14px_30px_-12px_rgba(90,20,0,0.6)] transition-transform hover:-translate-y-0.5"
              >
                Launch app
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={`${APP_URL}/faucet`}
                className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Get test stocks
              </a>
            </div>
          </motion.div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {COLUMNS.map((c) => (
              <div key={c.h}>
                <p className="text-[14px] text-white/60">{c.h}</p>
                <ul className="mt-4 space-y-3">
                  {c.l.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") && !href.startsWith(APP_URL) ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-[17px] font-semibold tracking-[-0.02em] text-white decoration-white/50 underline-offset-4 hover:underline"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Disclosure */}
        <p className="max-w-[68rem] px-6 pb-12 text-[14.5px] leading-[1.75] text-white/80 sm:px-10">
          SAMA is software that matches orders for tokenized stocks between wallets and settles them through a Solana
          program. SAMA never holds your tokens: an order approves the sell amount to a program address, and tokens move
          only inside a settlement that passes the program&apos;s checks. SAMA currently runs on Solana devnet, where test
          tokens have no value and are not shares. Reference prices come from CoinGecko. Stock names, xStocks, Meteora,
          Jupiter and other marks belong to their owners and are shown only to identify assets and venues.
        </p>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-y border-white/20 px-6 py-5 text-[14px] sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 font-medium">
            <span>© 2026 SAMA</span>
            <a href={`${DOCS_URL}/security/`} className="hover:underline">
              Security
            </a>
            <a href={`${DOCS_URL}/limitations/`} className="hover:underline">
              Limitations
            </a>
          </div>
          <span className="flex items-center gap-2 font-medium">
            <span className="relative flex size-2.5">
              <span className="anim-ping absolute inset-0 rounded-full bg-[#5dff9e]" />
              <span className="relative size-2.5 rounded-full bg-[#3dd68c] ring-2 ring-white/30" />
            </span>
            Live on Solana devnet
          </span>
        </div>

        {/* Giant wordmark, cut by the bottom edge */}
        <div ref={ref} className="relative h-[22vw] max-h-[300px] overflow-hidden px-6 sm:px-10">
          <motion.img
            src="/brand/sama-logo-white.svg"
            alt=""
            aria-hidden
            style={reduce ? undefined : { y: rise }}
            className="absolute inset-x-6 top-[14%] w-[calc(100%-3rem)] select-none opacity-25 sm:inset-x-10 sm:w-[calc(100%-5rem)]"
            draggable={false}
          />
        </div>
      </div>
    </footer>
  );
}
