"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Ban,
  Bot,
  CircleDot,
  EyeOff,
  PenLine,
  Route,
  ScanSearch,
  ShieldCheck,
  Gauge,
  KeyRound,
  Plus,
  Wallet,
  XCircle,
} from "lucide-react";
import { EASE, Eyebrow, Reveal, SectionHead, cx } from "@/components/ui";
import { FAQ } from "@/lib/faq";

const WHY = [
  {
    icon: Wallet,
    t: "Non-custodial",
    d: "Tokens stay in your wallet until the ring settles. SAMA holds a delegate approval for the amount you signed, nothing more.",
  },
  {
    icon: PenLine,
    t: "One signature",
    d: "Approve and place order travel in one transaction from your wallet. A rebalance plan is signed once too.",
  },
  {
    icon: CircleDot,
    t: "Rings, not just pairs",
    d: "When no direct partner exists, the matcher closes a ring of up to four wallets so more orders fill.",
  },
  {
    icon: Gauge,
    t: "One reference price",
    d: "Each round settles at a CoinGecko snapshot posted on-chain after the round seals, the same for every leg.",
  },
  {
    icon: EyeOff,
    t: "Sealed rounds",
    d: "Order details go on-chain as a hash commitment and are only revealed at settlement.",
  },
  {
    icon: XCircle,
    t: "Cancel free while open",
    d: "Change your mind before the round seals and cancel. The approval comes down with the order.",
  },
  {
    icon: ShieldCheck,
    t: "Minimum enforced",
    d: "The program checks your minimum receive at settlement. A fill below it fails instead of landing.",
  },
  {
    icon: ScanSearch,
    t: "Verifiable",
    d: "Anyone can re-check a settled ring against their own RPC with verifyRing from the SDK.",
  },
  {
    icon: Route,
    t: "Leftover stays yours",
    d: "Unmatched amounts never leave your wallet. Route them through a Meteora pool with a separate signature if you want.",
  },
  {
    icon: Bot,
    t: "Agent-ready",
    d: "Agents place real orders and fill open legs through the same program and the same rules as people.",
  },
  {
    icon: KeyRound,
    t: "Revoke any time",
    d: "Remove SAMA's approval from your token account whenever you like, from the app or the SDK.",
  },
  {
    icon: Ban,
    t: "No account to open",
    d: "Connect a Solana wallet and swap. Status and receipts come from on-chain events.",
  },
];

export function Why() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5">
        <SectionHead
          eyebrow="Why SAMA"
          title={
            <>
              Trusted with every swap:
              <br />
              <span className="text-ink3">non-custodial, atomic, sealed and checkable.</span>
            </>
          }
        />
        <Reveal className="mt-14">
          <ul className="grid overflow-hidden rounded-[22px] border border-line md:grid-cols-2">
            {WHY.map((w, i) => {
              const Icon = w.icon;
              return (
                <motion.li
                  key={w.t}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  className={cx(
                    "group flex gap-4 border-line p-6 transition-colors hover:bg-wash",
                    i < WHY.length - (WHY.length % 2 ? 1 : 2) && "border-b",
                    i < WHY.length - 1 && "max-md:border-b",
                    i % 2 === 0 && "md:border-r",
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-[12px] border border-line bg-card text-ink transition-colors group-hover:border-ac/30 group-hover:text-ac">
                    <Icon className="size-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-medium tracking-[-0.025em]">{w.t}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink2">{w.d}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-24 bg-bg py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1120px] gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="display mt-5 text-[40px] text-ink sm:text-[56px]">
            A few things
            <br />
            worth knowing.
          </h2>
          <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-ink2">
            Answers about custody, pricing, settlement and getting started on devnet.
          </p>
          <a
            href="mailto:support@samafi.xyz"
            className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[15px] font-medium text-bg transition-transform hover:scale-[1.03]"
          >
            Contact us
          </a>
        </Reveal>

        <div className="space-y-3">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={Math.min(i, 4) * 0.04}>
                <div className={cx("rounded-[20px] border bg-card transition-colors", isOpen ? "border-ac/40" : "border-line")}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="text-[17px] font-medium tracking-[-0.02em] text-ink">{f.q}</span>
                    <Plus className={cx("size-5 shrink-0 text-ink2 transition-transform duration-300", isOpen && "rotate-45 text-ac")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[560px] px-6 pb-6 text-[15.5px] leading-relaxed text-ink2">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
