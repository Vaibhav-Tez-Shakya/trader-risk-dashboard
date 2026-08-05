import React, { useEffect, useRef, useState } from 'react';
import styles from './RiskIndicator.module.css';

function RiskIndicator({ riskMetrics, maxDrawdown, dailyLossLimit }) {
  const { 
    currentDrawdown, 
    remainingDrawdown, 
    dailyLoss, 
    remainingDailyLoss, 
    riskStatus, 
    drawdownPercent,
    totalPnl
  } = riskMetrics;
  
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const currentRef = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      'Safe': '#6a8a5a',
      'Approaching Limit': '#d4a050',
      'At Risk': '#c06050'
    };
    return colors[status] || '#8a7a6a';
  };

  const getStatusBackground = (status) => {
    const colors = {
      'Safe': 'rgba(106, 138, 90, 0.1)',
      'Approaching Limit': 'rgba(212, 160, 80, 0.1)',
      'At Risk': 'rgba(192, 96, 80, 0.1)'
    };
    return colors[status] || 'rgba(138, 122, 106, 0.05)';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Safe': '✓',
      'Approaching Limit': '⚠',
      'At Risk': '✗'
    };
    return icons[status] || '';
  };

  return (
    <div 
      ref={containerRef} 
      className={`${styles.container} ${isVisible ? styles.visible : ''}`}
    >
      <h2 className={styles.title}>Risk Status</h2>
      <div 
        className={`${styles.statusBadge} ${styles[`status-${riskStatus.toLowerCase().replace(' ', '-')}`]}`}
        style={{ 
          backgroundColor: getStatusBackground(riskStatus),
          borderColor: getStatusColor(riskStatus)
        }}
      >
        <span className={styles.statusIcon} style={{ color: getStatusColor(riskStatus) }}>
          {getStatusIcon(riskStatus)}
        </span>
        <span className={styles.statusLabel}>Status</span>
        <span className={styles.statusValue} style={{ color: getStatusColor(riskStatus) }}>
          {riskStatus}
        </span>
        <span className={styles.statusPercent}>
          {drawdownPercent.toFixed(0)}% of limit used
        </span>
      </div>
      
      <div className={styles.metrics}>
        <div className={styles.metric}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>Drawdown</span>
            <span className={styles.metricValue}>
              ${currentDrawdown.toLocaleString()}
              <span className={styles.metricSub}>
                of ${maxDrawdown.toLocaleString()}
              </span>
            </span>
          </div>
          <div className={styles.progressBar}>
            <div 
              className={`${styles.progressFill} ${styles.progressAnimate}`}
              style={{ 
                width: `${Math.min(drawdownPercent, 100)}%`,
                backgroundColor: getStatusColor(riskStatus)
              }}
            />
          </div>
          <div className={styles.metricFooter}>
            <span className={styles.metricSubtext}>
              ${remainingDrawdown.toLocaleString()} remaining
            </span>
            <span className={styles.metricSubtext}>
              {drawdownPercent.toFixed(1)}% used
            </span>
          </div>
        </div>

        <div className={styles.metric}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>Daily Loss</span>
            <span className={styles.metricValue}>
              ${dailyLoss.toLocaleString()}
              <span className={styles.metricSub}>
                of ${dailyLossLimit.toLocaleString()}
              </span>
            </span>
          </div>
          <div className={styles.progressBar}>
            <div 
              className={`${styles.progressFill} ${styles.progressAnimate}`}
              style={{ 
                width: `${Math.min((dailyLoss / dailyLossLimit) * 100, 100)}%`,
                backgroundColor: dailyLoss > dailyLossLimit * 0.8 ? '#c06050' : 
                               dailyLoss > dailyLossLimit * 0.5 ? '#d4a050' : '#6a8a5a'
              }}
            />
          </div>
          <div className={styles.metricFooter}>
            <span className={styles.metricSubtext}>
              ${remainingDailyLoss.toLocaleString()} remaining
            </span>
            <span className={styles.metricSubtext}>
              {dailyLossLimit > 0 ? ((dailyLoss / dailyLossLimit) * 100).toFixed(1) : 0}% used
            </span>
          </div>
        </div>
      </div>

      <div className={styles.summary}>
        <div className={`${styles.summaryItem} ${styles.summaryItem1}`}>
          <span className={styles.summaryLabel}>Max Drawdown Limit</span>
          <span className={styles.summaryValue}>${maxDrawdown.toLocaleString()}</span>
        </div>
        <div className={`${styles.summaryItem} ${styles.summaryItem2}`}>
          <span className={styles.summaryLabel}>Daily Loss Limit</span>
          <span className={styles.summaryValue}>${dailyLossLimit.toLocaleString()}</span>
        </div>
        <div className={`${styles.summaryItem} ${styles.summaryItem3}`}>
          <span className={styles.summaryLabel}>Current P&L</span>
          <span className={`${styles.summaryValue} ${totalPnl >= 0 ? styles.positive : styles.negative}`}>
            {totalPnl >= 0 ? '+' : ''}${totalPnl?.toLocaleString() || 0}
          </span>
        </div>
      </div>
    </div>
  );
}

export default RiskIndicator;