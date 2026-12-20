import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SAMA: Solana Portfolio Rebalancing",
    short_name: "SAMA",
    description: "Rebalance and swap tokenized stocks on Solana with one signature.",
    start_url: "/",
    display: "browser",
    background_color: "#0b0b0d",
    theme_color: "#0b0b0d",
    icons: [{ src: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
  };
}
