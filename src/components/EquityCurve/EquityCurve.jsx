import React, { useEffect, useRef, useState } from 'react';
import styles from './EquityCurve.module.css';

function EquityCurve({ data }) {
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

  const maxBalance = Math.max(...data.map(d => d.balance), data[0]?.balance || 0);
  const minBalance = Math.min(...data.map(d => d.balance), data[0]?.balance || 0);
  const range = maxBalance - minBalance || 1;

  const areaPoints = data.map((d, index) => {
    const x = (index / (data.length - 1 || 1)) * 100;
    const y = ((maxBalance - d.balance) / range) * 90 + 5;
    return `${x},${y}`;
  }).join(' ') + ' 100,100 0,100';

  const startingPoint = data[0]?.balance || 0;
  const currentPoint = data[data.length - 1]?.balance || 0;
  const isUp = currentPoint >= startingPoint;
  const totalChange = currentPoint - startingPoint;
  const changePercent = startingPoint > 0 ? (totalChange / startingPoint) * 100 : 0;

  const segments = data.map((d, index) => {
    if (index === 0) return null;
    const x1 = ((index - 1) / (data.length - 1 || 1)) * 100;
    const y1 = ((maxBalance - data[index - 1].balance) / range) * 90 + 5;
    const x2 = (index / (data.length - 1 || 1)) * 100;
    const y2 = ((maxBalance - d.balance) / range) * 90 + 5;
    const color = d.balance >= data[index - 1].balance ? '#6a8a5a' : '#c06050';
    return { x1, y1, x2, y2, color };
  }).filter(Boolean);

  const gradientId = `gradient-${isUp ? 'up' : 'down'}`;

  return (
    <div 
      ref={containerRef} 
      className={`${styles.container} ${isVisible ? styles.visible : ''}`}
    >
      <h2 className={styles.title}>Equity Curve</h2>
      <div className={styles.chartContainer}>
        <svg className={styles.chart} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isUp ? '#6a8a5a' : '#c06050'} stopOpacity="0.3"/>
              <stop offset="100%" stopColor={isUp ? '#6a8a5a' : '#c06050'} stopOpacity="0.02"/>
            </linearGradient>
          </defs>
          
          <polygon
            points={areaPoints}
            fill={`url(#${gradientId})`}
            className={styles.areaFill}
          />
          
          {segments.map((seg, idx) => (
            <line
              key={idx}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={seg.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              className={styles.curveSegment}
              style={{ animationDelay: `${idx * 0.1}s` }}
            />
          ))}
          
          {data.map((d, index) => {
            const x = (index / (data.length - 1 || 1)) * 100;
            const y = ((maxBalance - d.balance) / range) * 90 + 5;
            const isLast = index === data.length - 1;
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={isLast ? 4 : 2}
                fill={isLast ? (isUp ? '#6a8a5a' : '#c06050') : '#2c1810'}
                opacity={isLast ? 1 : 0.4}
                className={styles.dataPoint}
                style={{ animationDelay: `${index * 0.1}s` }}
              />
            );
          })}
        </svg>
        
        <div className={styles.labels}>
          <span className={styles.label}>Start: ${startingPoint.toLocaleString()}</span>
          <span className={styles.label}>End: ${currentPoint.toLocaleString()}</span>
        </div>
        
        <div className={styles.stats}>
          <div className={`${styles.stat} ${styles.statItem}`}>
            <span className={styles.labelText}>Change</span>
            <span className={`${styles.valueText} ${isUp ? styles.up : styles.down}`}>
              {isUp ? '+' : ''}${Math.abs(totalChange).toLocaleString()}
            </span>
          </div>
          <div className={`${styles.stat} ${styles.statItem}`}>
            <span className={styles.labelText}>Return</span>
            <span className={`${styles.valueText} ${isUp ? styles.up : styles.down}`}>
              {isUp ? '+' : ''}{changePercent.toFixed(2)}%
            </span>
          </div>
          <div className={`${styles.stat} ${styles.statItem}`}>
            <span className={styles.labelText}>Peak</span>
            <span className={styles.valueText}>${maxBalance.toLocaleString()}</span>
          </div>
          <div className={`${styles.stat} ${styles.statItem}`}>
            <span className={styles.labelText}>Trough</span>
            <span className={styles.valueText}>${minBalance.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EquityCurve;