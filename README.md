# Trader Risk Dashboard

A dashboard for traders to monitor account performance and risk metrics.

## How to Run

1. Install dependencies:

2. Start the development server:

3. Open http://localhost:3000 in your browser

## What I Built

A trader risk dashboard that displays:
- Account summary with starting balance, current balance, and total P&L
- Trading performance metrics including win rate, largest win/loss
- Risk indicator showing drawdown status and daily loss limits
- Equity curve visualization
- Trade history table

## Additional Feature: Equity Curve

I added an equity curve chart that visualizes the trader's account balance progression over time. This helps traders see their performance trajectory, identify trends, and understand whether their strategy is consistently profitable or experiencing drawdowns. The curve provides immediate visual feedback on whether the account is trending up or down, complementing the numerical metrics with a visual representation.

## Product Questions

### 1. What is drawdown in trading?

Drawdown is the reduction in a trader's account balance from a peak to a subsequent trough. It represents the maximum loss experienced from a high point before a new high is reached. Drawdown is typically expressed as a percentage or dollar amount and measures the risk and volatility of a trading strategy.

### 2. Why do you think a trader would care about their remaining drawdown rather than just their current P&L?

Remaining drawdown is more important than current P&L because it indicates how much room the trader has before hitting their account limit and potentially having their trading privileges revoked. A trader could have positive P&L overall but still be close to their drawdown limit if they experienced a large loss that hasn't been recovered. This forward-looking metric helps traders manage risk proactively rather than reactively.

### 3. If you had another day to work on this dashboard, what would you improve?

With another day, I would add:
- Time-based filtering to view performance by different periods (today, this week, this month)
- A more sophisticated equity curve with interactive tooltips showing trade details on hover
- Performance breakdown by asset type to identify which assets are most profitable
- Export functionality for trade data and performance metrics
- Risk alerts with sound notifications when approaching limits
# Trader Risk Dashboard

A trader dashboard for monitoring account performance and risk metrics.

## Live Demo

[View Live Demo](YOUR_DEPLOYMENT_URL_HERE)

## How to Run Locally

1. Clone the repository:

2. Install dependencies:

3. Start the development server:

4. Open http://localhost:3000 in your browser

## What I Built

A trader risk dashboard that displays:
- Account summary with starting balance, current balance, and total P&L
- Trading performance metrics including win rate, winning/losing trades, largest win/loss
- Risk indicator showing drawdown status and daily loss limits with visual progress bars
- Equity curve visualization showing account balance progression
- Trade history table with all transactions

## Additional Feature: Equity Curve

I added an equity curve chart that visualizes the trader's account balance progression over time. This helps traders see their performance trajectory, identify trends, and understand whether their strategy is consistently profitable or experiencing drawdowns. The curve provides immediate visual feedback on whether the account is trending up or down, complementing the numerical metrics with a visual representation.

## Technical Details

- **Framework**: React.js
- **Styling**: CSS Modules with responsive design
- **Data**: All calculations derived from trade data (no hardcoded values)
- **Responsive**: Works on desktop, tablet, and mobile

## Product Questions

### 1. What is drawdown in trading?

Drawdown is the reduction in a trader's account balance from a peak to a subsequent trough. It represents the maximum loss experienced from a high point before a new high is reached. Drawdown is typically expressed as a percentage or dollar amount and measures the risk and volatility of a trading strategy.

### 2. Why do you think a trader would care about their remaining drawdown rather than just their current P&L?

Remaining drawdown is more important than current P&L because it indicates how much room the trader has before hitting their account limit and potentially having their trading privileges revoked. A trader could have positive P&L overall but still be close to their drawdown limit if they experienced a large loss that hasn't been recovered. This forward-looking metric helps traders manage risk proactively rather than reactively.

### 3. If you had another day to work on this dashboard, what would you improve?

With another day, I would add:
- Time-based filtering to view performance by different periods (today, this week, this month)
- Performance breakdown by asset type to identify which assets are most profitable
- Export functionality for trade data and performance metrics
- Risk alerts with visual notifications when approaching limits
- More detailed equity curve with interactive tooltips

## Tech Stack

- React 18
- CSS Modules
- Create React App

## Deployment

This project is deployed on Vercel/Netlify.