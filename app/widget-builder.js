/**
 * Dynamic Widget Builder - Frontend
 * Creates and manages widgets via AI commands
 */

class WidgetBuilderUI {
    constructor() {
        this.widgets = new Map();
        this.container = document.querySelector('.widget-grid');
        this.nextPosition = { row: 0, col: 0 };
    }
    
    init() {
        // Listen for AI commands
        window.addEventListener('widget-command', (e) => {
            this.handleCommand(e.detail);
        });
    }
    
    async handleCommand(command) {
        try {
            const response = await fetch('/api/ai/command', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ command })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.addWidget(data.widget);
                return { success: true, message: data.message };
            } else {
                return { success: false, message: data.message };
            }
        } catch (e) {
            console.error('WidgetBuilderUI error:', e);
            return { success: false, message: e.message };
        }
    }
    
    addWidget(widget) {
        const widgetEl = this.createWidgetElement(widget);
        this.container.appendChild(widgetEl);
        
        // Animate in
        widgetEl.style.opacity = '0';
        widgetEl.style.transform = 'translateY(20px)';
        
        requestAnimationFrame(() => {
            widgetEl.style.transition = 'all 0.5s ease';
            widgetEl.style.opacity = '1';
            widgetEl.style.transform = 'translateY(0)';
        });
        
        this.widgets.set(widget.id, { widget, element: widgetEl });
    }
    
    createWidgetElement(widget) {
        const div = document.createElement('div');
        div.className = 'widget';
        div.id = widget.id;
        
        // Size based on type
        if (widget.type === 'trading' || widget.type === 'twitter') {
            div.classList.add('widget-large');
        }
        
        div.innerHTML = this.getWidgetHTML(widget);
        
        return div;
    }
    
    getWidgetHTML(widget) {
        switch(widget.type) {
            case 'chart':
                return this.getChartHTML(widget);
            case 'stats':
                return this.getStatsHTML(widget);
            case 'trading':
                return this.getTradingHTML(widget);
            case 'twitter':
                return this.getTwitterHTML(widget);
            case 'progress':
                return this.getProgressHTML(widget);
            case 'receipt':
                return this.getReceiptHTML(widget);
            default:
                return this.getDefaultHTML(widget);
        }
    }
    
    getChartHTML(widget) {
        return `
            <div class="widget-header">
                <h3>📊 ${widget.config.title}</h3>
                <span class="widget-live">● LIVE</span>
            </div>
            <div class="widget-content">
                <div class="mini-chart" id="${widget.id}-chart">
                    <svg viewBox="0 0 200 60" class="chart-svg">
                        <polyline fill="none" stroke="var(--accent-cyan)" stroke-width="2"
                            points="0,30 40,25 80,35 120,20 160,28 200,15"/>
                    </svg>
                </div>
            </div>
        `;
    }
    
    getStatsHTML(widget) {
        return `
            <div class="widget-header">
                <h3>📈 ${widget.config.title}</h3>
            </div>
            <div class="widget-content">
                <div class="price-display">
                    <span class="price">${widget.config.prefix || ''}${widget.config.value}</span>
                    <span class="change positive">${widget.config.change}</span>
                </div>
            </div>
        `;
    }
    
    getTradingHTML(widget) {
        return `
            <div class="widget-header">
                <h3>📊 ${widget.config.title}</h3>
                <span class="widget-live">● LIVE</span>
            </div>
            <div class="widget-content">
                <div class="portfolio-total">
                    <span class="amount">$${widget.config.balance || '0'}</span>
                    <span class="change ${widget.config.pnl >= 0 ? 'positive' : 'negative'}">
                        ${widget.config.pnl >= 0 ? '+' : ''}${widget.config.pnl || '0'}
                    </span>
                </div>
                <div class="trader-info">
                    <span>Trader: ${widget.config.trader || 'N/A'}</span>
                </div>
            </div>
        `;
    }
    
    getTwitterHTML(widget) {
        return `
            <div class="widget-header">
                <h3>🐦 ${widget.config.title}</h3>
                <span class="widget-status">${widget.config.queued || 0} queued</span>
            </div>
            <div class="widget-content">
                <div class="twitter-stats">
                    <div class="stat-item">
                        <span class="stat-value">${widget.config.queued || 0}</span>
                        <span class="stat-label">Queued</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${widget.config.posted || 0}</span>
                        <span class="stat-label">Posted</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${widget.config.followers || 0}</span>
                        <span class="stat-label">Followers</span>
                    </div>
                </div>
                <div class="twitter-handle">@${widget.config.handle || 'patricfarley98'}</div>
            </div>
        `;
    }
    
    getProgressHTML(widget) {
        const pct = Math.round((widget.config.current / widget.config.total) * 100);
        
        return `
            <div class="widget-header">
                <h3>📊 ${widget.config.title}</h3>
            </div>
            <div class="widget-content">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${pct}%"></div>
                </div>
                <div class="progress-text">${widget.config.current}/${widget.config.total} ${widget.config.unit} (${pct}%)</div>
            </div>
        `;
    }
    
    getReceiptHTML(widget) {
        return `
            <div class="widget-header">
                <h3>🧾 ${widget.config.title}</h3>
                <span class="widget-status">${widget.config.count || 0} receipts</span>
            </div>
            <div class="widget-content">
                <div class="receipt-total">
                    <span class="total-label">Total Spent</span>
                    <span class="total-value">$${widget.config.total || '0'}</span>
                </div>
            </div>
        `;
    }
    
    getDefaultHTML(widget) {
        return `
            <div class="widget-header">
                <h3>📦 ${widget.config.title || 'Widget'}</h3>
            </div>
            <div class="widget-content">
                <p>${JSON.stringify(widget.config)}</p>
            </div>
        `;
    }
    
    removeWidget(id) {
        const widget = this.widgets.get(id);
        if (widget) {
            widget.element.style.opacity = '0';
            widget.element.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                widget.element.remove();
                this.widgets.delete(id);
            }, 500);
        }
    }
    
    updateWidget(id, config) {
        const widget = this.widgets.get(id);
        if (widget) {
            // Fetch updated widget
            fetch(`/api/widgets/${id}`)
                .then(res => res.json())
                .then(data => {
                    widget.widget = data;
                    widget.element.innerHTML = this.getWidgetHTML(data);
                });
        }
    }
}

// Initialize
const widgetBuilderUI = new WidgetBuilderUI();

// Export for global access
window.WidgetBuilderUI = widgetBuilderUI;

console.log('🔧 Widget Builder UI initialized');
