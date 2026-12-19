"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Check, ShieldCheck } from "lucide-react";
import { APP_URL, EASE, PrimaryButton, SectionHead, Token, cx } from "@/components/ui";

type Step = { title: string; body: string; ui: React.ReactNode };

/* ---------- small mock pieces, white cards inside the orange tiles ---------- */

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[14px] bg-card p-3.5 text-left shadow-[0_18px_40px_-18px_rgba(120,30,0,0.55)]">
      <p className="text-[12.5px] font-semibold text-ink">{title}</p>
      {sub && <p className="mt-0.5 text-[10px] leading-snug text-ink3">{sub}</p>}
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

function Row({ k, v, tone }: { k: string; v: React.ReactNode; tone?: "pos" }) {
  return (
    <div className="flex items-center justify-between border-b border-line/70 py-[7px] text-[10.5px] last:border-0">
      <span className="text-ink3">{k}</span>
      <span className={cx("font-medium", tone === "pos" ? "text-pos" : "text-ink")}>{v}</span>
    </div>
  );
}

function Field({ label, sym, amount }: { label: string; sym: "NVDAx" | "TSLAx"; amount: string }) {
  return (
    <div className="rounded-[10px] bg-wash px-2.5 py-2">
      <p className="text-[9px] text-ink3">{label}</p>
      <div className="mt-0.5 flex items-center justify-between">
        <span className="text-[15px] font-semibold tracking-tight text-ink">{amount}</span>
        <span className="flex items-center gap-1 rounded-full bg-card px-1.5 py-0.5 text-[10px] font-semibold">
          <Token s={sym} size={14} /> {sym}
        </span>
      </div>
    </div>
  );
}

function Countdown({ from = 38 }: { from?: number }) {
  const [s, setS] = useState(from);
  useEffect(() => {
    const id = setInterval(() => setS((v) => (v <= 0 ? from : v - 1)), 1000);
    return () => clearInterval(id);
  }, [from]);
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-acsoft px-1.5 py-0.5 font-semibold tabular-nums text-acdeep">
      <span className="size-1.5 rounded-full bg-ac" />
      0:{String(s).padStart(2, "0")}
    </span>
  );
}

function Code({ lines }: { lines: React.ReactNode[] }) {
  return (
    <div className="h-[200px] overflow-hidden rounded-[12px] bg-[#141414] p-3 font-mono text-[9.5px] leading-[1.6] text-[#d4d4d8] shadow-[0_18px_40px_-18px_rgba(120,30,0,0.55)]">
      {lines.map((l, i) => (
        <div key={i} className="flex gap-2.5">
          <span className="w-3 select-none text-right text-[#5c5c5c]">{i + 1}</span>
          <span className="whitespace-pre">{l}</span>
        </div>
      ))}
    </div>
  );
}
const kw = (t: string) => <span className="text-[#ff7a4a]">{t}</span>;
const fn = (t: string) => <span className="text-[#b48cf0]">{t}</span>;
const str = (t: string) => <span className="text-[#3dd68c]">{t}</span>;
const c = (t: string) => <span className="text-[#6b6b6b]">{t}</span>;

/* ---------- the three flows ---------- */

const FLOWS: Record<string, Step[]> = {
  Swap: [
    {
      title: "Pick the pair",
      body: "Choose what to sell and what to receive. The reference rate and your minimum show before you sign.",
      ui: (
        <Card title="New swap" sub="Matched in the next round, at one reference price.">
          <div className="space-y-1.5">
            <Field label="You sell" sym="NVDAx" amount="60.48" />
            <div className="-my-2.5 flex justify-center">
              <span className="relative z-10 grid size-5 place-items-center rounded-md border-2 border-card bg-wash2">
                <ArrowDown className="size-3" />
              </span>
            </div>
            <Field label="You receive" sym="TSLAx" amount="19.965" />
          </div>
          <Row k="Rate" v="1 NVDAx = 0.3301 TSLAx" />
        </Card>
      ),
    },
    {
      title: "Sign once",
      body: "One signature approves the amount and places a sealed order in the open round. Cancel free while it is open.",
      ui: (
        <Card title="Order placed" sub="One wallet signature, two instructions.">
          <Row k="Approve 60.48 NVDAx" v={<Check className="size-3.5 text-pos" strokeWidth={3} />} />
          <Row k="Place sealed order" v={<Check className="size-3.5 text-pos" strokeWidth={3} />} />
          <Row k="Round closes in" v={<Countdown />} />
          <Row k="Minimum receive" v="19.87 TSLAx" />
        </Card>
      ),
    },
    {
      title: "Ring settles",
      body: "When the round closes, the matcher pairs wallets or builds a ring, and one transaction moves every leg.",
      ui: (
        <div className="rounded-[14px] bg-card p-3.5 text-center shadow-[0_18px_40px_-18px_rgba(120,30,0,0.55)]">
          <span className="mx-auto grid size-10 place-items-center rounded-full bg-ac text-white shadow-[inset_0_-5px_10px_rgba(140,30,0,0.35),0_8px_18px_-8px_rgba(255,74,23,0.8)]"><Check className="size-5" strokeWidth={3} /></span>
          <p className="mt-1.5 text-[12.5px] font-semibold">Ring settled</p>
          <div className="mt-2 text-left">
            <Row k="Status" v="Settled" tone="pos" />
            <Row k="Leg 1" v="NVDAx → TSLAx" />
            <Row k="Leg 2" v="TSLAx → NVDAx" />
            <Row k="Price" v="CoinGecko snapshot" />
          </div>
        </div>
      ),
    },
    {
      title: "Keep or route the rest",
      body: "Anything not matched stays in your wallet. Swap it in the Meteora pool with a separate signature, or wait.",
      ui: (
        <div className="rounded-[14px] bg-card p-3.5 text-center shadow-[0_18px_40px_-18px_rgba(120,30,0,0.55)]">
          <span className="mx-auto grid size-10 place-items-center rounded-full bg-ac text-white shadow-[inset_0_-5px_10px_rgba(140,30,0,0.35),0_8px_18px_-8px_rgba(255,74,23,0.8)]"><ShieldCheck className="size-5" strokeWidth={2.4} /></span>
          <p className="mt-1.5 text-[12.5px] font-semibold">Receipt</p>
          <div className="mt-2 text-left">
            <Row k="Result" v="Full match" tone="pos" />
            <Row k="Received" v="19.965 TSLAx" />
            <Row k="Unmatched" v="Stays in wallet" />
            <Row k="Proof" v={<span className="text-ac">Open round ↗</span>} />
          </div>
        </div>
      ),
    },
  ],
  Rebalance: [
    {
      title: "Set your target",
      body: "Give each holding a weight. SAMA keeps a band around it so small moves do not trigger trades.",
      ui: (
        <Card title="Target weights" sub="Band ±5 points">
          {(
            [
              ["NVDAx", 40],
              ["TSLAx", 30],
              ["USDC", 30],
            ] as const
          ).map(([s, w], i) => (
            <div key={s} className="mb-2 last:mb-0">
              <div className="flex items-center justify-between text-[10.5px]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Token s={s} size={14} />
                  {s}
                </span>
                <span className="tabular-nums text-ink2">{w}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-wash2">
                <motion.div
                  className="h-full rounded-full bg-ac"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${w * 2}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.12, ease: EASE }}
                />
              </div>
            </div>
          ))}
        </Card>
      ),
    },
    {
      title: "Get advice past the band",
      body: "When a weight drifts outside its band, the advisor explains what moved and proposes the legs.",
      ui: (
        <div className="rounded-[14px] bg-card p-3.5 text-left shadow-[0_18px_40px_-18px_rgba(120,30,0,0.55)]">
          <p className="flex items-center gap-1.5 text-[10px] text-ink3">
            <span className="size-1.5 rounded-full bg-[#f5b544]" /> Smart advice · New
          </p>
          <p className="mt-1.5 text-[12.5px] font-semibold">Rebalance recommended</p>
          <p className="mt-1 text-[10.5px] leading-snug text-ink2">
            USDC is 48.7 points under target, past its ±5 point band.
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full bg-ac px-2.5 py-1 text-[10px] font-semibold text-white">Review rebalance</span>
            <span className="rounded-full bg-wash2 px-2.5 py-1 text-[10px] font-semibold">Open</span>
          </div>
        </div>
      ),
    },
    {
      title: "Sign the plan once",
      body: "Every leg of the plan goes into the open round together. You approve the whole plan with one signature.",
      ui: (
        <Card title="Rebalance plan" sub="Legs placed in the next round">
          <Row
            k="Leg 1"
            v={
              <span className="flex items-center gap-1">
                <Token s="NVDAx" size={12} /> → <Token s="USDC" size={12} />
              </span>
            }
          />
          <Row
            k="Leg 2"
            v={
              <span className="flex items-center gap-1">
                <Token s="TSLAx" size={12} /> → <Token s="USDC" size={12} />
              </span>
            }
          />
          <Row k="Signatures" v="1" />
        </Card>
      ),
    },
    {
      title: "Rounds settle the legs",
      body: "Matched legs settle wallet to wallet. Anything left over can go through the pool, or wait for the next round.",
      ui: (
        <Card title="Progress" sub="Status from on-chain events">
          {["Signed", "Finding a Circle", "Matching", "Settled"].map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.25, duration: 0.4 }}
              className="flex items-center gap-2 py-[5px] text-[10.5px]"
            >
              <span className="grid size-4 place-items-center rounded-full bg-pos/15 text-pos">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
              {p}
            </motion.div>
          ))}
        </Card>
      ),
    },
  ],
  SDK: [
    {
      title: "Quote",
      body: "Ask the API for a quote. It returns the round, the reference rate and the minimum to protect.",
      ui: (
        <Code
          lines={[
            <>{c("// 1. ask for a quote")}</>,
            <>{kw("const")} q = {kw("await")} api.{fn("quote")}({"{"}</>,
            <>{"  "}from: {str('"NVDA"')}, to: {str('"TSLA"')},</>,
            <>{"  "}amount: {str('"0.5"')}, mode: {str('"in"')},</>,
            <>{"});"}</>,
            <>{c("// q: round, reference rate, minimum")}</>,
          ]}
        />
      ),
    },
    {
      title: "Build and sign",
      body: "The SDK builds approve plus place_order. The wallet signs and sends; the SDK never holds a key.",
      ui: (
        <Code
          lines={[
            <>{kw("const")} built = {kw("await")}</>,
            <>{"  "}api.{fn("buildPlaceOrder")}({"{"}</>,
            <>{"    "}quote: q, ...</>,
            <>{"  "}{"});"}</>,
            <>&nbsp;</>,
            <>{c("// approve + place_order, unsigned")}</>,
            <>{kw("const")} sig = {kw("await")} wallet.</>,
            <>{"  "}{fn("signAndSend")}(built.instructions);</>,
            <>{c("// the SDK never sees your key")}</>,
          ]}
        />
      ),
    },
    {
      title: "Follow the stream",
      body: "Status comes from chain events over a WebSocket, not from a timer in the browser.",
      ui: (
        <Code
          lines={[
            <>{c("// 3. status from chain events")}</>,
            <>stream.{fn("subscribe")}(</>,
            <>{"  "}{str("`order:${id}`")},</>,
            <>);</>,
            <>&nbsp;</>,
            <>stream.{fn("on")}({str('"order.settled"')},</>,
            <>{"  "}showReceipt);</>,
          ]}
        />
      ),
    },
    {
      title: "Verify the ring",
      body: "Anyone can re-check a settled ring against their own RPC with verifyRing.",
      ui: (
        <Code
          lines={[
            <>{c("// 4. re-check it yourself")}</>,
            <>{kw("const")} r = {kw("await")}</>,
            <>{"  "}{fn("verifyRing")}(rpc, ringId);</>,
            <>&nbsp;</>,
            <>{kw("if")} (!r.ok) {"{"}</>,
            <>{"  "}{kw("throw")} {kw("new")} {fn("Error")}(r.checks);</>,
            <>{"}"}</>,
            <>&nbsp;</>,
            <>{c("// r.ok, r.legs, r.checks")}</>,
          ]}
        />
      ),
    },
  ],
};
const TAB_NAMES = Object.keys(FLOWS);

export function How() {
  const [tab, setTab] = useState(TAB_NAMES[0]);
  const steps = FLOWS[tab];

  return (
    <section id="how" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5">
        <SectionHead
          title={
            <>
              How SAMA handles
              <br />
              every swap
            </>
          }
        />

        <div role="tablist" className="mx-auto mt-8 flex w-fit gap-1 rounded-full p-1">
          {TAB_NAMES.map((n) => (
            <button
              key={n}
              role="tab"
              aria-selected={tab === n}
              onClick={() => setTab(n)}
              className={cx(
                "relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors",
                tab === n ? "text-ink" : "text-ink2 hover:text-ink",
              )}
            >
              {tab === n && (
                <motion.span
                  layoutId="how-pill"
                  className="absolute inset-0 rounded-full bg-wash2"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative">{n === "SDK" ? "API & SDK" : n}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-10">
          {/* the line joining the step numbers */}
          <div className="absolute inset-x-[12.5%] top-[268px] hidden h-px bg-[repeating-linear-gradient(90deg,var(--color-line)_0_6px,transparent_6px_12px)] lg:block" />

          <AnimatePresence mode="wait">
            <motion.ol
              key={tab}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ show: { transition: { staggerChildren: 0.08 } }, exit: { transition: { staggerChildren: 0.03 } } }}
            >
              {steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                    exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
                  }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="glow-card group relative h-[240px] w-full overflow-hidden rounded-[18px]">
                    <div className="dots absolute inset-0 opacity-50" />
                    <div className="absolute inset-x-5 top-5 transition-transform duration-500 ease-out group-hover:-translate-y-2">
                      {s.ui}
                    </div>
                  </div>
                  <span className="relative z-10 mt-4 grid size-8 place-items-center rounded-full border border-line bg-card text-[13px] font-medium text-ink2">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[18px] font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 max-w-[250px] text-[14px] leading-relaxed text-ink2">{s.body}</p>
                </motion.li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-center">
          <PrimaryButton href={`${APP_URL}/swap`}>
            Try a swap
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
