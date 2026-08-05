export const calculateMetrics = (trades, startingBalance) => {
  const totalPnl = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const currentBalance = startingBalance + totalPnl;
  
  const winningTrades = trades.filter(t => t.pnl > 0);
  const losingTrades = trades.filter(t => t.pnl < 0);
  
  const winRate = trades.length > 0 
    ? (winningTrades.length / trades.length) * 100 
    : 0;
  
  const largestWinning = winningTrades.length > 0
    ? Math.max(...winningTrades.map(t => t.pnl))
    : 0;
  
  const largestLosing = losingTrades.length > 0
    ? Math.min(...losingTrades.map(t => t.pnl))
    : 0;
  
  return {
    totalPnl,
    currentBalance,
    winningCount: winningTrades.length,
    losingCount: losingTrades.length,
    winRate,
    largestWinning,
    largestLosing
  };
};

export const calculateRiskMetrics = (trades, startingBalance, maxDrawdown, dailyLossLimit) => {
  const totalPnl = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const currentDrawdown = Math.max(0, -totalPnl);
  const remainingDrawdown = Math.max(0, maxDrawdown - currentDrawdown);
  
  const todayPnl = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const dailyLoss = Math.max(0, -todayPnl);
  const remainingDailyLoss = Math.max(0, dailyLossLimit - dailyLoss);
  
  const drawdownPercent = maxDrawdown > 0 ? (currentDrawdown / maxDrawdown) * 100 : 0;
  
  let riskStatus = 'Safe';
  if (drawdownPercent >= 80) {
    riskStatus = 'At Risk';
  } else if (drawdownPercent >= 50) {
    riskStatus = 'Approaching Limit';
  }
  
  return {
    currentDrawdown,
    remainingDrawdown,
    dailyLoss,
    remainingDailyLoss,
    riskStatus,
    drawdownPercent,
    totalPnl
  };
};

export const calculateEquityCurve = (trades, startingBalance) => {
  let balance = startingBalance;
  return trades.map(trade => {
    balance += trade.pnl;
    return {
      tradeId: trade.id,
      balance: balance,
      pnl: trade.pnl
    };
  });
};

export const calculateAssetPerformance = (trades) => {
  const assetMap = {};
  trades.forEach(trade => {
    if (!assetMap[trade.asset]) {
      assetMap[trade.asset] = { totalPnl: 0, tradeCount: 0 };
    }
    assetMap[trade.asset].totalPnl += trade.pnl;
    assetMap[trade.asset].tradeCount += 1;
  });
  return assetMap;
};