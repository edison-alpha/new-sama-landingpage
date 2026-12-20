export type Faq = { q: string; a: string };

/** Shown on the landing page and emitted as FAQPage structured data. */
export const FAQ: Faq[] = [
  {
    q: "Which protocol finds the other side of a Solana rebalance?",
    a: "SAMA. It pairs wallets whose tokenized-stock rebalances point opposite ways on Solana, so the two sides trade with each other at one reference price instead of both paying a liquidity pool.",
  },
  {
    q: "What is SAMA?",
    a: "SAMA is a Solana protocol for rebalancing tokenized stocks. When you rebalance, another wallet is usually making the opposite trade. SAMA finds that wallet, settles the match wallet to wallet at one reference price in a single transaction, and leaves any unmatched part in your wallet.",
  },
  {
    q: "How does SAMA rebalance a Solana portfolio?",
    a: "You save a target mix. SAMA tracks how far each holding drifts from it and waits until a holding leaves its tolerance band, so it does not trade for every small move. When one does, SAMA proposes the orders that bring every tracked asset back toward target, balanced through USDC, and you sign each one.",
  },
  {
    q: "Does SAMA hold my tokens?",
    a: "No. Signing an order approves the exact sell amount to a program address. Nothing is moved into a vault, and your tokens stay in your wallet until the ring settles.",
  },
  {
    q: "What happens if nobody wants the other side?",
    a: "Whatever is not matched stays in your wallet. You can swap the rest in the Meteora pool with a separate signature.",
  },
  {
    q: "Which price does a swap settle at?",
    a: "One reference price from a CoinGecko snapshot, posted before the round. A settlement too far from that snapshot is refused, with a separate limit for when the market is closed.",
  },
  {
    q: "Can I take the approval back?",
    a: "Yes. SAMA only holds an approval for the amount you signed, and you can remove it from your token account any time, from the app or with buildRevoke in the SDK.",
  },
  {
    q: "Do I need an account or KYC to start?",
    a: "No account to open. Connect a Solana wallet and swap. Status and receipts come from on-chain events.",
  },
  {
    q: "Which tokens can I swap or rebalance?",
    a: "Tokenized US stocks and ETFs such as NVDAx, TSLAx, AAPLx, SPYx and QQQx, plus USDC. Every pair has its own Circle.",
  },
  {
    q: "What is a Circle?",
    a: "A Circle groups the wallets that want the same pair, so each round has more orders to match. You can see who is in it, when its round closes and what just matched.",
  },
  {
    q: "Can I cancel an order?",
    a: "Yes, for free while the round is still open. Once the round closes, the order is matched or stays in your wallet.",
  },
  {
    q: "What if the price moves against me?",
    a: "You set a minimum receive when you sign. The program checks it at settlement, and a fill below it does not go through.",
  },
  {
    q: "What do the agents do?",
    a: "Agents place real orders and fill open legs through the same program and the same rules as people, so rounds close with fewer gaps.",
  },
  {
    q: "Can I build on SAMA?",
    a: "Yes. The TypeScript SDK builds orders, follows the stream and verifies rings. The wallet signs; the SDK never holds a key.",
  },
  {
    q: "Can trading be paused?",
    a: "Trading can be paused for the whole program or for a single asset. Pausing never touches anyone's tokens.",
  },
  {
    q: "How can I check a settled swap myself?",
    a: "Use the Explorer to see every round and ring, or call verifyRing in the SDK. It re-reads the ring from the chain and compares legs, balances and the plan against the result.",
  },
  {
    q: "Is SAMA live on mainnet?",
    a: "Not yet. SAMA runs on Solana devnet today. Claim test stocks from the faucet and try a swap end to end.",
  },
];
