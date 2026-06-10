export type PriceDataPoint = {
  time: string;
  price: number;
};

export type AllocationSegment = {
  name: string;
  value: number;
  color: string;
};

export type Asset = {
  name: string;
  ticker: string;
  price: string;
  change: string;
  amount: string;
  value: string;
  positive: boolean;
};

export type Chain = {
  id: string;
  name: string;
  nativeSymbol: string;
  color: string;
};

export type Transaction = {
  id: string;
  chainId: string;
  walletAddress: string;
  amount: number;
  createdAt: number;
};

export type Wallet = {
  id: string;
  chainId: string;
  address: string;
  createdAt: number;
};
