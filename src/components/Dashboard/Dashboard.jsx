import React from 'react';
import AccountSummary from '../AccountSummary/AccountSummary';
import TradingPerformance from '../TradingPerformance/TradingPerformance';
import RiskIndicator from '../RiskIndicator/RiskIndicator';
import EquityCurve from '../EquityCurve/EquityCurve';
import TradeTable from '../TradeTable/TradeTable';
import { calculateMetrics, calculateRiskMetrics, calculateEquityCurve } from '../../utils/calculations';
import styles from './Dashboard.module.css';

function Dashboard({ trades, account }) {
  const metrics = calculateMetrics(trades, account.STARTING_BALANCE);
  const riskMetrics = calculateRiskMetrics(
    trades, 
    account.STARTING_BALANCE, 
    account.MAX_DRAWDOWN, 
    account.DAILY_LOSS_LIMIT
  );
  const equityData = calculateEquityCurve(trades, account.STARTING_BALANCE);

  return (
    <div className={styles.dashboard}>
      <div className={styles.topSection}>
        <AccountSummary 
          startingBalance={account.STARTING_BALANCE}
          currentBalance={metrics.currentBalance}
          totalPnl={metrics.totalPnl}
        />
        <RiskIndicator 
          riskMetrics={riskMetrics}
          maxDrawdown={account.MAX_DRAWDOWN}
          dailyLossLimit={account.DAILY_LOSS_LIMIT}
        />
      </div>
      <div className={styles.middleSection}>
        <TradingPerformance metrics={metrics} />
        <EquityCurve data={equityData} />
      </div>
      <div className={styles.bottomSection}>
        <TradeTable trades={trades} />
      </div>
    </div>
  );
}

export default Dashboard;