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
