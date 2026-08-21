/**
 * Trade Management Service
 * CRUD operations for trades
 */

import { save, load } from './storage.js';

const TRADES_KEY = 'trades';

const getTrades = () => {
  return load(TRADES_KEY, []);
};

const addTrade = (trade) => {
  const trades = getTrades();
  const newTrade = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...trade
  };
  trades.push(newTrade);
  save(TRADES_KEY, trades);
  return newTrade;
};

const updateTrade = (id, updates) => {
  const trades = getTrades();
  const index = trades.findIndex(t => t.id === id);
  if (index !== -1) {
    trades[index] = {
      ...trades[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    save(TRADES_KEY, trades);
    return trades[index];
  }
  return null;
};

const deleteTrade = (id) => {
  const trades = getTrades();
  const filtered = trades.filter(t => t.id !== id);
  save(TRADES_KEY, filtered);
  return filtered.length < trades.length;
};

const getTradeById = (id) => {
  const trades = getTrades();
  return trades.find(t => t.id === id);
};

const calculateStats = () => {
  const trades = getTrades();
  if (trades.length === 0) {
    return {
      totalTrades: 0,
      winRate: 0,
      wins: 0,
      losses: 0,
      totalProfit: 0,
      totalLoss: 0,
      avgWin: 0,
      avgLoss: 0,
      profitFactor: 0,
      expectancy: 0,
      largestWin: 0,
      largestLoss: 0
    };
  }

  let wins = 0, losses = 0, totalProfit = 0, totalLoss = 0;
  let largestWin = 0, largestLoss = 0;

  trades.forEach(trade => {
    const pnl = parseFloat(trade.pnl) || 0;
    if (pnl > 0) {
      wins++;
      totalProfit += pnl;
      largestWin = Math.max(largestWin, pnl);
    } else if (pnl < 0) {
      losses++;
      totalLoss += Math.abs(pnl);
      largestLoss = Math.max(largestLoss, Math.abs(pnl));
    }
  });

  const winRate = trades.length > 0 ? ((wins / trades.length) * 100).toFixed(1) : 0;
  const avgWin = wins > 0 ? (totalProfit / wins).toFixed(2) : 0;
  const avgLoss = losses > 0 ? (totalLoss / losses).toFixed(2) : 0;
  const profitFactor = totalLoss > 0 ? (totalProfit / totalLoss).toFixed(2) : (totalProfit > 0 ? 'Inf' : 0);
  const expectancy = trades.length > 0 ? ((totalProfit - totalLoss) / trades.length).toFixed(2) : 0;

  return {
    totalTrades: trades.length,
    winRate: parseFloat(winRate),
    wins,
    losses,
    totalProfit: parseFloat(totalProfit.toFixed(2)),
    totalLoss: parseFloat(totalLoss.toFixed(2)),
    avgWin: parseFloat(avgWin),
    avgLoss: parseFloat(avgLoss),
    profitFactor: profitFactor === 'Inf' ? 0 : parseFloat(profitFactor),
    expectancy: parseFloat(expectancy),
    largestWin,
    largestLoss
  };
};

export {
  getTrades,
  addTrade,
  updateTrade,
  deleteTrade,
  getTradeById,
  calculateStats
};
