/**
 * Trading Panel - Real-time Trading Dashboard
 * Integrates with CoinPilot/Hyperliquid
 */

class TradingPanel {
    constructor() {
        this.data = {
            balance: 236.98,
            pnl: -3.02,
            winRate: 79.9,
            positions: [],
            trades: []
        };
        
        this.container = null;
        this.refreshInterval = null;
    }
    
    init() {
        this.createPanel();
        this.startDataRefresh();
        this.initWebSocketListeners();
    }
    
    createPanel() {
        // Add trading section to sidebar
        const sidebar = document.querySelector('.sidebar .nav');
        
        const tradingSection = document.createElement('div');
        tradingSection.className = 'nav-section';
        tradingSection.innerHTML = `
            <h3>Trading</h3>
            <a href="#" class="nav-item" data-view="trading">
                <span class="nav-icon">📊</span>
                <span>Copy Trading</span>
                <span class="nav-badge" id="trading-badge">●</span>
            </a>
            <a href="#" class="nav-item" data-view="positions">
                <span class="nav-icon">📈</span>
                <span>Positions</span>
            </a>
            <a href="#" class="nav-item" data-view="history">
                <span class="nav-icon">📜</span>
                <span>History</span>
            </a>
        `;
        
        sidebar.appendChild(tradingSection);
        
        // Create trading view
        const mainContent = document.querySelector('.main-content');
        
        const tradingView = document.createElement('div');
        tradingView.id = 'trading-view';
        tradingView.className = 'view';
        tradingView.innerHTML = this.getTradingHTML();
        
        mainContent.appendChild(tradingView);
    }
    
    getTradingHTML() {
        return `
            <div class="view-header">
                <h1>📊 Copy Trading</h1>
                <p class="view-subtitle">Real-time portfolio and trader monitoring</p>
            </div>
            
            <div class="widget-grid">
                <div class="widget widget-large">
                    <div class="widget-header">
                        <h3>💰 Portfolio</h3>
                        <span class="widget-live">● LIVE</span>
                    </div>
                    <div class="widget-content">
                        <div class="portfolio-overview">
                            <div class="portfolio-metric">
                                <span class="metric-label">Total Balance</span>
                                <span class="metric-value" id="trading-balance">$${this.data.balance.toFixed(2)}</span>
                            </div>
                            <div class="portfolio-metric">
                                <span class="metric-label">P&L</span>
                                <span class="metric-value ${this.data.pnl >= 0 ? 'positive' : 'negative'}" id="trading-pnl">
                                    ${this.data.pnl >= 0 ? '+' : ''}${this.data.pnl.toFixed(2)}
                                </span>
                            </div>
                            <div class="portfolio-metric">
                                <span class="metric-label">Win Rate</span>
                                <span class="metric-value" id="trading-winrate">${this.data.winRate}%</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="widget">
                    <div class="widget-header">
                        <h3>👤 Lead Trader</h3>
                    </div>
                    <div class="widget-content">
                        <div class="trader-card">
                            <div class="trader-address" id="trader-address">0xdb7c...9a5c</div>
                            <div class="trader-stats">
                                <div class="trader-stat">
                                    <span class="stat-label">Win Rate</span>
                                    <span class="stat-value">79.9%</span>
                                </div>
                                <div class="trader-stat">
                                    <span class="stat-label">Trades</span>
                                    <span class="stat-value">245</span>
                                </div>
                                <div class="trader-stat">
                                    <span class="stat-label">Account</span>
                                    <span class="stat-value">$46,632</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="widget widget-wide">
                    <div class="widget-header">
                        <h3>📈 Positions</h3>
                        <span class="widget-status" id="positions-count">0 open</span>
                    </div>
                    <div class="widget-content">
                        <div class="positions-list" id="positions-list">
                            <div class="position-item empty">
                                <span>No open positions</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="widget widget-wide">
                    <div class="widget-header">
                        <h3>📜 Recent Trades</h3>
                    </div>
                    <div class="widget-content">
                        <div class="trades-list" id="trades-list">
                            <div class="trade-item">
                                <span class="trade-token">SOL</span>
                                <span class="trade-type buy">BUY</span>
                                <span class="trade-size">2.8</span>
                                <span class="trade-price">$82.50</span>
                                <span class="trade-pnl positive">+$4.93</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    async refreshData() {
        try {
            // Fetch real data
            const [balanceRes, leadRes, positionsRes] = await Promise.all([
                fetch('/api/trading/balance'),
                fetch('/api/trading/lead'),
                fetch('/api/trading/positions')
            ]);
            
            const balance = await balanceRes.json();
            const lead = await leadRes.json();
            const positions = await positionsRes.json();
            
            this.updateUI(balance, lead, positions);
        } catch (e) {
            console.error('TradingPanel refresh error:', e);
        }
    }
    
    updateUI(balance, lead, positions) {
        // Update balance
        const balanceEl = document.getElementById('trading-balance');
        if (balanceEl) {
            balanceEl.textContent = `$${balance.balance.toFixed(2)}`;
        }
        
        // Update P&L
        const pnlEl = document.getElementById('trading-pnl');
        if (pnlEl) {
            const pnl = balance.balance - 240; // Starting amount
            pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}`;
            pnlEl.className = `metric-value ${pnl >= 0 ? 'positive' : 'negative'}`;
        }
        
        // Update positions
        const positionsList = document.getElementById('positions-list');
        if (positionsList && positions.length > 0) {
            positionsList.innerHTML = positions.map(pos => `
                <div class="position-item">
                    <span class="position-token">${pos.token}</span>
                    <span class="position-size">${pos.size}</span>
                    <span class="position-entry">@ $${pos.entry}</span>
                    <span class="position-pnl ${pos.pnl >= 0 ? 'positive' : 'negative'}">
                        ${pos.pnl >= 0 ? '+' : ''}${pos.pnl.toFixed(2)} (${pos.pnlPercent.toFixed(2)}%)
                    </span>
                </div>
            `).join('');
            
            document.getElementById('positions-count').textContent = `${positions.length} open`;
        }
    }
    
    startDataRefresh() {
        this.refreshData();
        this.refreshInterval = setInterval(() => this.refreshData(), 30000);
    }
    
    initWebSocketListeners() {
        window.addEventListener('ws-message', (e) => {
            const { type, data } = e.detail;
            
            if (type === 'market_update') {
                this.updatePortfolio(data.portfolio);
            }
        });
    }
    
    updatePortfolio(portfolio) {
        const balanceEl = document.getElementById('trading-balance');
        if (balanceEl) {
            balanceEl.textContent = `$${portfolio.total.toFixed(2)}`;
        }
    }
}

// Initialize
const tradingPanel = new TradingPanel();

// Export
window.TradingPanel = tradingPanel;

console.log('📊 Trading Panel initialized');
