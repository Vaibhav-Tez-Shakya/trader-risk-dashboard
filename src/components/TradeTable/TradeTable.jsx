import React, { useEffect, useRef, useState } from 'react';
import styles from './TradeTable.module.css';

function TradeTable({ trades }) {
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

  return (
    <div 
      ref={containerRef} 
      className={`${styles.container} ${isVisible ? styles.visible : ''}`}
    >
      <h2 className={styles.title}>Trade History</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Direction</th>
              <th>P&L</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, index) => (
              <tr key={trade.id} className={styles.rowItem} style={{ animationDelay: `${index * 0.1}s` }}>
                <td>{trade.asset}</td>
                <td>
                  <span className={`${styles.direction} ${trade.type === 'Long' ? styles.long : styles.short}`}>
                    {trade.type}
                  </span>
                </td>
                <td className={trade.pnl >= 0 ? styles.positive : styles.negative}>
                  {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TradeTable;