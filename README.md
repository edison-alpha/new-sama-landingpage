# SAMA landing

Marketing page for SAMA, separate from the app (`../sama-frontend`). Next.js 16, Tailwind 4, `motion`.

```bash
pnpm install
pnpm dev        # http://localhost:3400
pnpm build && pnpm start
```

Links point to the app and docs. Override at build time:

- `NEXT_PUBLIC_APP_URL` (default `https://app.samafi.xyz`)
- `NEXT_PUBLIC_DOCS_URL` (default `https://docs.samafi.xyz`)

## Layout

| File | Section |
| --- | --- |
| `components/nav.tsx` | Sticky top bar, mobile menu |
| `components/hero.tsx` | Headline and the orange band with the app screenshot; tabs pan/zoom the screenshot |
| `components/opportunity.tsx` | Built on (Solana, CoinGecko, Meteora, Jupiter) and the problem statement |
| `components/how.tsx` | Four-step flow for Swap, Rebalance and SDK |
| `components/features.tsx` | Bento: ring matching, counterparties, reference price, atomic settle, minimum, Circles |
| `components/products.tsx` | Swap, Circles, Rebalance, Explorer, SDK, Assistant tiles |
| `components/trust.tsx` | Why SAMA list and Security cards |
| `components/closing.tsx` | Final call to action and footer |

Assets: `public/shots/app-trade.webp` (app screenshot), `public/tokens/*.png` (CoinGecko token art), `public/brand`, `public/venues`, `public/avatars` (copied from sama-frontend).

Figures in the mock cards (60.48 NVDAx, rate 0.3301, round 12143, "48.7 points under target") are taken from the app screenshot. Do not add performance or savings numbers that are not measured.
