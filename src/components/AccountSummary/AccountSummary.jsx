import React, { useEffect, useRef, useState } from 'react';
import styles from './AccountSummary.module.css';

function AccountSummary({ startingBalance, currentBalance, totalPnl }) {
  const isPositive = totalPnl >= 0;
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
      <h2 className={styles.title}>Account Summary</h2>
      <div className={styles.grid}>
        <div className={`${styles.card} ${styles.card1}`}>
          <span className={styles.label}>Starting Balance</span>
          <span className={`${styles.value} ${styles.countUp}`}>
            ${startingBalance.toLocaleString()}
          </span>
        </div>
        <div className={`${styles.card} ${styles.card2}`}>
          <span className={styles.label}>Current Balance</span>
          <span className={`${styles.value} ${styles.countUp}`}>
            ${currentBalance.toLocaleString()}
          </span>
        </div>
        <div className={`${styles.card} ${styles.totalPnl} ${styles.card3}`}>
          <span className={styles.label}>Total P&L</span>
          <span className={`${styles.value} ${isPositive ? styles.positive : styles.negative} ${styles.countUp}`}>
            {isPositive ? '+' : ''}${totalPnl.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AccountSummary;