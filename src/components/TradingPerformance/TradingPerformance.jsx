import React, { useEffect, useRef, useState } from 'react';
import styles from './TradingPerformance.module.css';

function TradingPerformance({ metrics }) {
  const { 
    winningCount, 
    losingCount, 
    winRate, 
    largestWinning, 
    largestLosing,
    totalPnl
  } = metrics;
  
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

  const performanceItems = [
    { label: 'Total P&L', value: `${totalPnl >= 0 ? '+' : ''}$${totalPnl.toLocaleString()}`, type: 'pnl' },
    { label: 'Winning Trades', value: winningCount, type: 'win' },
    { label: 'Losing Trades', value: losingCount, type: 'lose' },
    { label: 'Win Rate', value: `${winRate.toFixed(1)}%`, type: 'rate' },
    { label: 'Largest Win', value: `+$${largestWinning.toLocaleString()}`, type: 'win' },
    { label: 'Largest Loss', value: `-$${Math.abs(largestLosing).toLocaleString()}`, type: 'lose' }
  ];

  return (
    <div 
      ref={containerRef} 
      className={`${styles.container} ${isVisible ? styles.visible : ''}`}
    >
      <h2 className={styles.title}>Trading Performance</h2>
      <div className={styles.grid}>
        {performanceItems.map((item, index) => (
          <div 
            key={index} 
            className={`${styles.card} ${styles[item.type]} ${styles.cardItem}`}
          >
            <span className={styles.label}>{item.label}</span>
            <span className={`${styles.value} ${styles.countUp}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TradingPerformance;