export const trades = [
  { id: 1, asset: 'BTC', type: 'Long', pnl: 1200 },
  { id: 2, asset: 'ETH', type: 'Short', pnl: -450 },
  { id: 3, asset: 'BTC', type: 'Short', pnl: 800 },
  { id: 4, asset: 'SOL', type: 'Long', pnl: -300 },
  { id: 5, asset: 'ETH', type: 'Long', pnl: 2000 }
];

export const accountRules = {
  startingBalance: 100000,
  maxDrawdown: 10000,
  dailyLossLimit: 5000
};