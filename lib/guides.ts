import type { Faq } from "@/lib/faq";

export type Guide = {
  slug: string;
  lang: "en" | "id";
  /** <title>, kept near 60 characters. */
  title: string;
  /** Meta description, kept near 155 characters. */
  description: string;
  h1: string;
  kicker: string;
  intro: string;
  keywords: string[];
  sections: { h: string; p: string[]; list?: string[] }[];
  faq: Faq[];
  related: string[];
};

const DISCLOSURE_EN =
  "SAMA runs on Solana devnet today. Tokens there are test tokens with no market value, and the settlement program has not been externally audited. Nothing here is investment advice.";

export const GUIDES: Guide[] = [
  {
    slug: "solana-portfolio-rebalancing",
    lang: "en",
    title: "Solana Portfolio Rebalancing: Bands, Targets, One Signature",
    description:
      "How Solana portfolio rebalancing works in SAMA: set a target mix, wait for a holding to leave its band, then sign the few orders that bring you back.",
    h1: "Solana portfolio rebalancing, without trading for its own sake",
    kicker: "Rebalance on Solana",
    intro:
      "SAMA is a Solana rebalancing protocol built for tokenized stocks and ETFs. You describe the mix you want, SAMA watches how far your wallet drifts from it, and proposes orders only when a holding has moved far enough to matter.",
    keywords: [
      "Solana portfolio rebalancing",
      "Solana rebalance",
      "rebalance on Solana",
      "Solana portfolio rebalancer",
      "Solana auto rebalance",
      "portfolio rebalancing bands",
      "non-custodial rebalancing",
    ],
    sections: [
      {
        h: "What a Solana rebalance does",
        p: [
          "Rebalancing returns a portfolio to the weights you chose. If you want 30% in NVDAx and a rally pushes it to 38%, a rebalance sells the excess and buys the assets that fell behind.",
          "On Solana this normally means several swaps through pools, and each swap pays a spread, price impact and a network fee. SAMA reduces that cost by matching your orders with wallets that want the opposite trade before anything goes to a pool.",
        ],
      },
      {
        h: "Targets, drift and the band",
        p: [
          "You save a target as whole percentages that total 100%. Drift is the gap between a holding's current weight and its target, in percentage points.",
          "SAMA does not trade for every small move. A holding is out of band when its drift is larger than the wider of 5 percentage points or 20% of its own target, so a 40% target has an 8 point band. Inside the band, waiting is a valid answer and the page says so.",
        ],
      },
      {
        h: "How a rebalance plan is built",
        p: ["When a holding leaves its band, the plan moves every tracked asset toward its target in three steps."],
        list: [
          "Size: each asset moves to its target value, and trades under $1 are dropped as dust.",
          "Balance with USDC: USDC is the cash leg, so money bought equals money sold and a plan never spends cash you do not have.",
          "Orders: sells are paired with buys directly where possible, and the rest goes through USDC. Each order carries a minimum equal to the reference price less 1% slippage.",
        ],
      },
      {
        h: "You sign every order",
        p: [
          "SAMA never trades for you. Each order is sealed and signed from your wallet, and the program rejects any settlement that gives you less than the minimum you signed. Your tokens stay in your wallet until a ring settles.",
          "An optional quarterly review flags a rebalance each calendar quarter even if no holding left its band.",
        ],
      },
      {
        h: "What rebalancing does and does not do",
        p: [
          "A one-year backtest of SAMA's method found that rebalancing beat buy and hold by a small margin and mainly reduced the number of trades. It did not reduce volatility. SAMA does not claim that rebalancing makes money.",
          DISCLOSURE_EN,
        ],
      },
    ],
    faq: [
      {
        q: "How often should I rebalance a Solana portfolio?",
        a: "SAMA uses a band instead of a calendar. It proposes orders when a holding drifts more than 5 percentage points or 20% of its target, whichever is wider, and you can add a quarterly review on top.",
      },
      {
        q: "Does SAMA rebalance automatically?",
        a: "SAMA proposes the plan and you approve each order with your wallet. Nothing trades without your signature, including the AI assistant.",
      },
      {
        q: "Which assets can I rebalance?",
        a: "Tokenized US stocks and ETFs such as NVDAx, TSLAx, AAPLx, SPYx and QQQx, with USDC as the cash leg.",
      },
    ],
    related: ["what-is-portfolio-rebalancing", "rebalancing-bands-explained", "how-to-rebalance-tokenized-stocks"],
  },
  {
    slug: "what-is-portfolio-rebalancing",
    lang: "en",
    title: "What Is Portfolio Rebalancing? A Plain Explanation",
    description:
      "Portfolio rebalancing explained: what drift is, why investors rebalance, calendar versus band rebalancing, and what it costs on chain.",
    h1: "What is portfolio rebalancing?",
    kicker: "Guide",
    intro:
      "Portfolio rebalancing means trading your holdings back to the weights you decided on. Prices move, weights drift, and without a rebalance your portfolio slowly becomes something you did not choose.",
    keywords: [
      "what is portfolio rebalancing",
      "how to rebalance a portfolio",
      "portfolio drift",
      "calendar rebalancing",
      "threshold rebalancing",
      "rebalance crypto portfolio",
      "crypto portfolio rebalancing",
    ],
    sections: [
      {
        h: "An example",
        p: [
          "Say you target 50% in a broad index token, 30% in a chip stock token and 20% in USDC. After the chip stock doubles, it may be 45% of the portfolio and the index only 35%. Rebalancing sells some of the winner and buys the laggard so the weights return to 50, 30 and 20.",
        ],
      },
      {
        h: "Why people rebalance",
        p: ["The usual reasons are about risk, not return."],
        list: [
          "To stop one position from quietly dominating the portfolio's risk.",
          "To keep the allocation you picked on purpose.",
          "To follow a rule instead of reacting to the market.",
        ],
      },
      {
        h: "Calendar and band rebalancing",
        p: [
          "Calendar rebalancing trades on a schedule, for example every quarter. Band, or threshold, rebalancing trades only when a holding drifts outside a tolerance. Bands trade less often, which matters when every trade has a fee and a spread.",
          "SAMA uses bands by default and offers a quarterly review as an option.",
        ],
      },
      {
        h: "What rebalancing costs on chain",
        p: [
          "A rebalance is a set of sells and buys, and each pays a pool spread, price impact and a network fee. That is why fewer, smaller trades matter. SAMA matches opposite orders between wallets first, at one reference price, and only the unmatched part goes to a pool.",
        ],
      },
      {
        h: "Does rebalancing make money?",
        p: [
          "Not reliably. Rebalancing controls allocation and risk concentration. In SAMA's own one-year backtest it beat buy and hold by a small margin and mainly cut the number of trades. Treat it as discipline, not as a return engine.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a rebalancing band?",
        a: "A tolerance around each target weight. A holding inside its band is left alone; one outside it triggers a rebalance.",
      },
      {
        q: "Is rebalancing the same as swapping?",
        a: "No. A swap exchanges one asset for another. A rebalance is a plan of several swaps that moves the whole portfolio toward its target mix.",
      },
    ],
    related: ["solana-portfolio-rebalancing", "rebalancing-bands-explained", "peer-to-peer-rebalancing"],
  },
  {
    slug: "rebalancing-bands-explained",
    lang: "en",
    title: "Rebalancing Bands Explained: Threshold Rebalancing in SAMA",
    description:
      "Threshold rebalancing explained with numbers: how SAMA's band of 5 points or 20% of target decides when a portfolio is worth rebalancing.",
    h1: "Rebalancing bands: when is a portfolio worth rebalancing?",
    kicker: "Guide",
    intro:
      "A band is the amount a holding may drift from its target before SAMA suggests a trade. It exists to keep you from paying fees and spread for moves that do not matter.",
    keywords: [
      "rebalancing bands",
      "threshold rebalancing",
      "tolerance band rebalancing",
      "band rebalancing",
      "portfolio drift calculator",
      "low turnover rebalancing",
      "minimum trade rebalancing",
    ],
    sections: [
      {
        h: "The rule",
        p: [
          "A holding is out of band when its drift, measured in percentage points, is larger than the wider of 5 points or 20% of its own target.",
        ],
      },
      {
        h: "Worked examples",
        p: ["The band scales with the size of the target, so small positions are not ignored and large ones are not over-traded."],
        list: [
          "Target 10%: 20% of target is 2 points, so the band is 5 points. Out of band above 15% or below 5%.",
          "Target 40%: 20% of target is 8 points, so the band is 8 points. Out of band above 48% or below 32%.",
          "Target 30%, holding at 36%: drift is 6 points against a 6 point band, so it is at the edge; at 37% it is out of band.",
        ],
      },
      {
        h: "What happens when one holding leaves its band",
        p: [
          "The plan moves every tracked asset toward its target, not only the one that drifted. Trades under $1 are dropped as dust, and USDC absorbs the difference so buys never exceed sells plus available cash.",
        ],
      },
      {
        h: "Why bands instead of constant rebalancing",
        p: [
          "In SAMA's backtest the band's measurable advantage was lower turnover rather than higher return. Fewer trades means fewer spreads and network fees, which is the honest case for a band.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I change the band?",
        a: "The band is fixed at the wider of 5 percentage points or 20% of the target. You can add a quarterly review to prompt a check even when nothing left its band.",
      },
      {
        q: "What does 'inside the band' mean for me?",
        a: "Nothing needs action. SAMA tells you that waiting is a valid answer and names the largest gap.",
      },
    ],
    related: ["solana-portfolio-rebalancing", "what-is-portfolio-rebalancing", "how-to-rebalance-tokenized-stocks"],
  },
  {
    slug: "how-to-rebalance-tokenized-stocks",
    lang: "en",
    title: "How to Rebalance Tokenized Stocks on Solana, Step by Step",
    description:
      "Step by step: connect a Solana wallet, claim test stocks, save a target and sign a rebalance of tokenized stocks like NVDAx, TSLAx and SPYx in SAMA.",
    h1: "How to rebalance tokenized stocks on Solana",
    kicker: "Tutorial",
    intro:
      "This walkthrough rebalances a portfolio of tokenized stocks on SAMA's Solana devnet. It takes a wallet, some test tokens from the faucet, and a few minutes.",
    keywords: [
      "rebalance tokenized stocks",
      "how to rebalance on Solana",
      "tokenized stock rebalancing",
      "xStocks rebalance",
      "Solana wallet rebalance",
      "Solana devnet faucet",
      "test stocks faucet",
    ],
    sections: [
      {
        h: "1. Connect a wallet and claim test stocks",
        p: [
          "Connect a Solana wallet such as Phantom, Solflare or Backpack. On devnet, the faucet gives you test tokens, so you can try everything without real money. No account or KYC is needed.",
        ],
      },
      {
        h: "2. Save a target",
        p: [
          "Open Target, choose the assets to track and enter whole percentages that total 100%. If the total falls short you can assign the rest to USDC. Saving a target does not touch your balances.",
        ],
      },
      {
        h: "3. Review drift",
        p: [
          "Open Rebalance. The status box says whether anything needs action and names the largest gap. If every holding is inside its band, the page tells you to wait.",
        ],
      },
      {
        h: "4. Approve the orders",
        p: ["Each order is sealed and signed from your wallet. Check the minimum shown on every order."],
        list: [
          "One order: select Rebalance.",
          "Several orders that do not share a token: select Sign all, and the wallet asks once per order.",
          "Several orders that sell the same token: SAMA signs them one at a time, because a token account holds only one approval at a time.",
        ],
      },
      {
        h: "5. Follow the result",
        p: [
          "Each order settles in its own round if it matches. If part of an order finds no counterpart, use Swap the rest to finish it in the pool. Every round and ring is visible in the Explorer.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need real money to try this?",
        a: "No. SAMA runs on Solana devnet, where the faucet gives you test tokens with no market value.",
      },
      {
        q: "What if I decline a signature halfway through a plan?",
        a: "Earlier orders can still settle. Check them in the Explorer, wait for balances to update and review a fresh plan for what remains.",
      },
    ],
    related: ["solana-portfolio-rebalancing", "swap-tokenized-stocks-solana", "tokenized-stocks-on-solana"],
  },
  {
    slug: "tokenized-stocks-on-solana",
    lang: "en",
    title: "Tokenized Stocks on Solana: xStocks, NVDAx, TSLAx and More",
    description:
      "What tokenized stocks on Solana are, how xStocks like NVDAx, TSLAx, AAPLx and SPYx work, and how to rebalance or swap them with SAMA.",
    h1: "Tokenized stocks on Solana",
    kicker: "Guide",
    intro:
      "Tokenized stocks are blockchain tokens that track the price of a listed share or ETF. On Solana they trade around the clock from a normal wallet, and SAMA is built for swapping and rebalancing them.",
    keywords: [
      "tokenized stocks Solana",
      "xStocks Solana",
      "onchain stocks",
      "NVDAx",
      "TSLAx",
      "AAPLx",
      "SPYx",
      "QQQx",
      "US stocks on Solana",
      "RWA Solana",
    ],
    sections: [
      {
        h: "What a tokenized stock is",
        p: [
          "A tokenized stock is a token whose price follows a real share, such as NVIDIA, Tesla or Apple, or a fund like SPY or QQQ. xStocks is one family of these tokens, written with an x suffix: NVDAx, TSLAx, AAPLx, SPYx, QQQx.",
        ],
      },
      {
        h: "Why people hold them on Solana",
        p: ["The appeal is practical."],
        list: [
          "Settlement in seconds from a self-custody wallet.",
          "USDC as the cash leg, so moving between stocks needs no brokerage account.",
          "Programmatic access: the same tokens can be read, swapped and verified by software.",
        ],
      },
      {
        h: "The cost problem SAMA addresses",
        p: [
          "Swapping NVDAx for TSLAx usually runs through a pool and a stablecoin, so you pay twice. A multi-asset rebalance pays these costs several times. SAMA collects orders into short rounds and lets wallets with opposite trades settle with each other at one reference price from CoinGecko, so only the unmatched part touches a pool.",
        ],
      },
      {
        h: "Things to know before you start",
        p: [
          "Tokenized stocks are not shares: they are tokens that track a price, and the rules of the issuer apply. SAMA currently runs on Solana devnet with test tokens that are not shares. Reference prices come from CoinGecko, and when the underlying market is closed SAMA applies a separate price limit.",
          DISCLOSURE_EN,
        ],
      },
    ],
    faq: [
      {
        q: "Are tokenized stocks the same as owning shares?",
        a: "Not necessarily. They are tokens that track a share price, and ownership rights depend on the issuer. Read the issuer's terms. On SAMA's devnet the tokens are test tokens and are not shares.",
      },
      {
        q: "Which tokenized stocks does SAMA support?",
        a: "NVDAx, TSLAx, AAPLx, MSFTx, AMZNx, GOOGLx, METAx, COINx, SPYx, QQQx and more, plus USDC.",
      },
    ],
    related: ["swap-tokenized-stocks-solana", "how-to-rebalance-tokenized-stocks", "sama-vs-pool-swap"],
  },
  {
    slug: "swap-tokenized-stocks-solana",
    lang: "en",
    title: "Swap Tokenized Stocks on Solana by Finding the Other Side",
    description:
      "Swap one tokenized stock for another on Solana, wallet to wallet, at one reference price. How SAMA swaps xStocks with a minimum receive you control.",
    h1: "Swap tokenized stocks on Solana, wallet to wallet",
    kicker: "Swap",
    intro:
      "A swap in SAMA is one half of a rebalance: you sell one tokenized stock to receive another, and SAMA first looks for the wallet on the other side. When it finds one, you trade with each other at one reference price and do not pay a pool's spread twice.",
    keywords: [
      "swap tokenized stocks",
      "swap stock for stock on Solana",
      "xStocks swap",
      "NVDAx TSLAx swap",
      "stock swap Solana",
      "non-custodial swap",
      "wallet to wallet swap",
    ],
    sections: [
      {
        h: "How a SAMA swap works",
        p: [
          "You pick a pair, for example NVDAx to TSLAx, and set a minimum to receive. Signing approves the exact sell amount to the SAMA program. At the next round, SAMA matches your order with others and the program moves tokens directly between wallets.",
        ],
      },
      {
        h: "Three shapes of match",
        p: ["Matching looks at the whole round at once."],
        list: [
          "Direct pair: A sells Apple for NVIDIA while B sells NVIDIA for Apple, and both fill at the reference price.",
          "Ring: A sells Apple for NVIDIA, B NVIDIA for Microsoft, C Microsoft for Apple, and all three settle in one atomic transaction. A ring can run through up to four wallets.",
          "Partial: only part of an order has a counterpart, the matched part settles and the rest stays in your wallet.",
        ],
      },
      {
        h: "Your protection",
        p: [
          "Your minimum receive is a promise: the program rejects a settlement below it, and scales the minimum for a partial fill. You can cancel for free while the round is open. SAMA never holds your tokens, and you can revoke the approval at any time.",
        ],
      },
      {
        h: "When nobody wants the other side",
        p: [
          "If nobody is heading the other way, nothing moves, and that is a valid result. Use Swap the rest to finish the unmatched part in the Meteora pool with a separate signature.",
        ],
      },
    ],
    faq: [
      {
        q: "Which price does a swap use?",
        a: "One reference price from a CoinGecko snapshot posted before the round. A settlement too far from the snapshot is refused.",
      },
      {
        q: "Is a SAMA swap cheaper than a pool swap?",
        a: "The matched part avoids pool spread and price impact. The unmatched part, if you finish it in a pool, pays the pool's normal costs. Savings depend on how much of your order finds a match.",
      },
    ],
    related: ["peer-to-peer-rebalancing", "sama-vs-pool-swap", "tokenized-stocks-on-solana"],
  },
  {
    slug: "peer-to-peer-rebalancing",
    lang: "en",
    title: "Peer-to-Peer Rebalancing: Wallet-to-Wallet Matching on Solana",
    description:
      "How peer-to-peer rebalancing works on Solana: batch rounds, one reference price and ring settlement between wallets with opposite trades.",
    h1: "Peer-to-peer rebalancing and wallet-to-wallet matching",
    kicker: "How it works",
    intro:
      "When you rebalance, another wallet is often making the opposite trade at the same moment. Peer-to-peer rebalancing lets the two of you settle with each other instead of both paying a pool.",
    keywords: [
      "peer-to-peer rebalancing",
      "wallet to wallet matching",
      "batch auction Solana",
      "frequent batch auction",
      "uniform clearing price",
      "coincidence of wants",
      "ring settlement",
      "atomic multi-wallet swap",
      "order matching Solana",
    ],
    sections: [
      {
        h: "Rounds instead of a continuous pool",
        p: [
          "SAMA collects orders in short, scheduled rounds. Inside a round it looks for orders that fit together, which is a batch auction: everyone in the round settles at the same reference price, so being first confers no advantage.",
        ],
      },
      {
        h: "Rings: matching more than two wallets",
        p: [
          "Exact opposites are rare, so SAMA also finds loops. A sells Apple for NVIDIA, B sells NVIDIA for Microsoft, C sells Microsoft for Apple. Each wants what the next holds, and the three settle in one atomic transaction. If any leg fails, none settles.",
        ],
      },
      {
        h: "Circles",
        p: [
          "A Circle groups the wallets that want the same pair, so each round has more orders to match. You can see who is in a Circle, when its round closes and what just matched.",
        ],
      },
      {
        h: "Verify it yourself",
        p: [
          "Every round, order and settlement is on Solana. The Explorer shows each ring, and the SDK's verifyRing re-reads a ring from the chain and compares legs and balances against the result.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it safe to match with strangers?",
        a: "The program moves tokens only inside a settlement that satisfies every order's minimum, and it settles a ring atomically. Tokens never sit in a SAMA vault.",
      },
      {
        q: "Who provides liquidity on devnet?",
        a: "Test agents place real orders through the same program and rules as people, so rounds close with fewer gaps. A round with no volume of its own is normal on devnet.",
      },
    ],
    related: ["swap-tokenized-stocks-solana", "sama-vs-pool-swap", "solana-portfolio-rebalancing"],
  },
  {
    slug: "sama-vs-pool-swap",
    lang: "en",
    title: "SAMA vs Swapping Through a Liquidity Pool: Costs Compared",
    description:
      "Where a pool swap and a SAMA match differ: spread, price impact, price source and custody when you swap or rebalance tokenized stocks on Solana.",
    h1: "SAMA versus swapping through a liquidity pool",
    kicker: "Compare",
    intro:
      "A pool swap and a SAMA match solve the same problem differently. This page lays out what changes, and what does not.",
    keywords: [
      "swap without liquidity pool",
      "AMM alternative",
      "DEX alternative Solana",
      "Jupiter alternative",
      "reduce swap fees Solana",
      "avoid paying spread twice",
      "zero price impact trading",
    ],
    sections: [
      {
        h: "At a glance",
        p: [
          "Pool swap: you trade against a pool's curve and pay its spread and price impact, at the price the pool shows when your transaction lands.",
          "SAMA match: you trade with another wallet at one reference price from CoinGecko, set before the round. The matched part pays no pool spread or price impact.",
        ],
      },
      {
        h: "What stays the same",
        p: ["Both are non-custodial and both settle on Solana."],
        list: [
          "You sign every order and keep your tokens until settlement.",
          "You set a minimum to receive, and a fill below it does not go through.",
          "Network fees still apply to the settlement transaction.",
        ],
      },
      {
        h: "Trade-offs",
        p: [
          "A pool fills instantly at any size it can absorb. SAMA settles in scheduled rounds, and an order only fills as far as counterparties exist. Whatever is unmatched stays in your wallet and can go to the Meteora pool through a separate swap.",
          "So SAMA is best when you can wait for a round and want to avoid paying spread twice, and a pool is best when you need to trade right now.",
        ],
      },
    ],
    faq: [
      {
        q: "Does SAMA replace Jupiter or Meteora?",
        a: "No. SAMA matches first and uses a pool, such as Meteora, only for the unmatched remainder.",
      },
    ],
    related: ["swap-tokenized-stocks-solana", "peer-to-peer-rebalancing", "tokenized-stocks-on-solana"],
  },
  {
    slug: "rebalance-portofolio-saham-solana",
    lang: "id",
    title: "Rebalance Portofolio Saham Token di Solana dengan SAMA",
    description:
      "Cara rebalance portofolio saham tokenisasi di Solana: tentukan target, tunggu posisi keluar dari band, lalu tanda tangani order. Non-custodial, di devnet.",
    h1: "Rebalance portofolio saham token di Solana",
    kicker: "Panduan",
    intro:
      "SAMA adalah protokol rebalancing dan swap di Solana untuk saham tokenisasi (xStocks) seperti NVDAx, TSLAx, AAPLx, dan SPYx. Anda menentukan komposisi portofolio, dan SAMA hanya mengusulkan order saat satu posisi sudah cukup jauh bergeser.",
    keywords: [
      "rebalance portofolio saham",
      "rebalancing Solana",
      "rebalance Solana",
      "saham tokenisasi",
      "saham token",
      "tukar saham di Solana",
      "swap saham Solana",
      "cara rebalance portofolio",
      "apa itu rebalancing",
      "aplikasi rebalancing Solana",
    ],
    sections: [
      {
        h: "Apa itu rebalancing portofolio?",
        p: [
          "Rebalancing berarti mengembalikan bobot aset ke komposisi yang Anda tentukan. Jika target NVDAx 30% lalu harganya naik sehingga bobotnya 38%, rebalance menjual kelebihannya dan membeli aset yang tertinggal.",
        ],
      },
      {
        h: "Target, drift, dan band",
        p: [
          "Target ditulis sebagai persentase bulat yang totalnya 100%. Drift adalah selisih bobot saat ini terhadap target, dalam poin persentase.",
          "SAMA tidak bertransaksi untuk setiap pergerakan kecil. Satu posisi dianggap keluar band jika drift-nya lebih besar dari yang lebih lebar antara 5 poin persentase atau 20% dari targetnya sendiri. Di dalam band, menunggu adalah jawaban yang sah.",
        ],
      },
      {
        h: "Bagaimana SAMA menekan biaya",
        p: [
          "Swap lewat pool membayar spread dan price impact di setiap langkah. SAMA mengumpulkan order dalam ronde singkat dan mencocokkan wallet yang ingin bertransaksi berlawanan, pada satu harga acuan dari CoinGecko. Hanya bagian yang tidak cocok yang diselesaikan lewat pool.",
        ],
      },
      {
        h: "Anda yang tanda tangan",
        p: [
          "SAMA tidak pernah memegang token Anda dan tidak pernah bertransaksi sendiri. Setiap order Anda tanda tangani dari wallet, dengan minimum penerimaan yang ditolak program jika tidak terpenuhi.",
          "SAMA saat ini berjalan di Solana devnet. Token di sana adalah token uji tanpa nilai pasar, dan program belum diaudit pihak luar. Ini bukan nasihat investasi.",
        ],
      },
    ],
    faq: [
      {
        q: "Apakah saya perlu uang sungguhan untuk mencoba?",
        a: "Tidak. SAMA berjalan di Solana devnet, dan faucet memberi token uji tanpa nilai pasar.",
      },
      {
        q: "Apakah SAMA menyimpan token saya?",
        a: "Tidak. Token tetap di wallet Anda sampai ronde selesai. Anda hanya menyetujui jumlah jual yang tepat untuk program SAMA, dan bisa mencabutnya kapan saja.",
      },
      {
        q: "Apakah rebalancing pasti menambah untung?",
        a: "Tidak. Pada backtest satu tahun milik SAMA, rebalancing unggul tipis dari buy and hold dan terutama mengurangi jumlah transaksi. SAMA tidak mengklaim rebalancing menghasilkan uang.",
      },
    ],
    related: ["solana-portfolio-rebalancing", "tokenized-stocks-on-solana", "how-to-rebalance-tokenized-stocks"],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
