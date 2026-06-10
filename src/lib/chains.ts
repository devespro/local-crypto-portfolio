import type { Chain } from "./types";

export const chains: Chain[] = [
  { id: "ethereum",  name: "Ethereum",         nativeSymbol: "ETH",   color: "#627EEA" },
  { id: "bitcoin",   name: "Bitcoin",          nativeSymbol: "BTC",   color: "#F7931A" },
  { id: "solana",    name: "Solana",           nativeSymbol: "SOL",   color: "#9945FF" },
  { id: "bnb",       name: "BNB Smart Chain",  nativeSymbol: "BNB",   color: "#F3BA2F" },
  { id: "polygon",   name: "Polygon",          nativeSymbol: "MATIC", color: "#8247E5" },
  { id: "avalanche", name: "Avalanche",        nativeSymbol: "AVAX",  color: "#E84142" },
  { id: "arbitrum",  name: "Arbitrum",         nativeSymbol: "ARB",   color: "#2D374B" },
  { id: "optimism",  name: "Optimism",         nativeSymbol: "OP",    color: "#FF0420" },
  { id: "base",      name: "Base",             nativeSymbol: "ETH",   color: "#0052FF" },
  { id: "tron",      name: "Tron",             nativeSymbol: "TRX",   color: "#EB0029" },
  { id: "cardano",   name: "Cardano",          nativeSymbol: "ADA",   color: "#0033AD" },
  { id: "polkadot",  name: "Polkadot",         nativeSymbol: "DOT",   color: "#E6007A" },
];

export const chainsById: Record<string, Chain> = Object.fromEntries(
  chains.map((c) => [c.id, c])
);
