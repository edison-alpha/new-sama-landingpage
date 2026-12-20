import { ImageResponse } from "next/og";

export const alt = "SAMA: Solana portfolio rebalancing and tokenized stock swaps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0b0b0d 0%, #1a0f0a 60%, #ff4a17 160%)",
          color: "#f4f4f2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 20, height: 20, borderRadius: 20, background: "#ff4a17" }} />
          SAMA
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, display: "flex" }}>
            Rebalance tokenized stocks on Solana
          </div>
          <div style={{ fontSize: 32, color: "#a9a9a4", display: "flex" }}>
            One signature. Matched wallet to wallet at one fair price.
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#ff8a5c", display: "flex" }}>samafi.xyz</div>
      </div>
    ),
    size,
  );
}
