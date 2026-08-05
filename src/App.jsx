import React, { useState } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import { trades } from './data/mockData';
import { ACCOUNT } from './utils/constants';
import styles from './App.module.css';

function App() {
  const [tradeData] = useState(trades);
  
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Trader Risk Dashboard</h1>
      </header>
      <main className={styles.main}>
        <Dashboard trades={tradeData} account={ACCOUNT} />
      </main>
    </div>
  );
}

export default App;