import type { Wallet } from "./types";

const STORAGE_KEY = "crypto-tracker:wallets";

export function loadWallets(): Wallet[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Wallet[]) : [];
  } catch {
    return [];
  }
}

export function saveWallets(wallets: Wallet[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wallets));
}

export function appendWallet(wallet: Wallet): Wallet[] {
  const next = [...loadWallets(), wallet];
  saveWallets(next);
  return next;
}
