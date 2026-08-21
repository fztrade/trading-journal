/**
 * Main Application Entry Point
 * Initializes app state, event listeners, and views
 */

import { getTrades, calculateStats } from './services/trades.js';
import { load, save, setSyncMode, getSyncMode } from './services/storage.js';
import { isFirebaseConfigured } from './services/config.js';

// Global state
let currentUser = null;
let trades = [];
let notes = [];
let reports = [];
let news = [];

const initApp = () => {
  // Check if Firebase is configured
  const fbConfigured = isFirebaseConfigured();
  const setupScreen = document.getElementById('setup-screen');
  const appDiv = document.getElementById('app');

  if (!fbConfigured) {
    // Show Firebase config notice
    const fbNotConfigured = document.getElementById('fb-not-configured');
    if (fbNotConfigured) {
      fbNotConfigured.style.display = 'block';
    }
  }

  // Load initial data
  loadAllData();

  // Setup event listeners
  setupEventListeners();

  // Initialize UI
  renderDashboard();
};

const loadAllData = () => {
  trades = load('trades', []);
  notes = load('notes', []);
  reports = load('reports', []);
  news = load('news', []);
};

const saveAllData = () => {
  save('trades', trades);
  save('notes', notes);
  save('reports', reports);
  save('news', news);
};

const setupEventListeners = () => {
  // Auth buttons
  const doLocalBtn = () => {
    setSyncMode('local');
    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
  };

  window.doLocal = doLocalBtn;
  window.openModal = () => document.getElementById('trade-mo').classList.add('open');
  window.closeMo = () => document.getElementById('trade-mo').classList.remove('open');

  // View switcher
  window.sv = (view) => {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(`nav-${view}`).classList.add('active');
  };
};

const renderDashboard = () => {
  const stats = calculateStats();
  
  // Update stat cards
  document.getElementById('s-wr').textContent = stats.winRate + '%';
  document.getElementById('s-wr-s').textContent = `${stats.wins}W / ${stats.losses}L`;
  document.getElementById('s-pf').textContent = stats.profitFactor.toFixed(2);
  document.getElementById('s-avg').textContent = `$${stats.avgWin} / $${stats.avgLoss}`;
  document.getElementById('s-tot').textContent = stats.totalTrades;
  document.getElementById('s-tot-s').textContent = `${stats.totalTrades} trades`;
  
  // Update equity curve placeholder
  if (stats.totalTrades > 0) {
    document.getElementById('dd').textContent = `${stats.totalTrades} trades recorded`;
  }
};

const showToast = (message, type = 'success') => {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

window.showToast = showToast;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
