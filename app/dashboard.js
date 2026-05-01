/**
 * Cortex Dashboard - Main JavaScript
 * Handles UI interactions, widget updates, and AI chat
 */

// Dashboard State
const state = {
    currentView: 'overview',
    widgets: [],
    agents: [
        { name: 'Coder', icon: '💻', status: 'active', task: 'Building dashboard' },
        { name: 'Researcher', icon: '🔍', status: 'active', task: 'Scanning markets' },
        { name: 'Writer', icon: '✍️', status: 'active', task: 'Generating tweets' },
        { name: 'Trader', icon: '📈', status: 'active', task: 'Monitoring positions' },
        { name: 'Organizer', icon: '📁', status: 'active', task: 'Processing receipts' }
    ],
    portfolio: {
        total: 236.98,
        change: 2.5,
        changeAmount: 5.78
    },
    sol: {
        price: 84.26,
        change: 1.08
    },
    alerts: [
        { type: 'warning', text: 'SOL up 5% - consider taking profit', time: '2m ago' },
        { type: 'info', text: 'New gem found: PEPE on Solana', time: '15m ago' },
        { type: 'success', text: 'Morning briefing delivered', time: '1h ago' }
    ]
};

// DOM Elements
const elements = {};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    initElements();
    initLoading();
    initNavigation();
    initWidgets();
    initChat();
    startRealTimeUpdates();
});

function initElements() {
    elements.loading = document.getElementById('loading');
    elements.dashboard = document.getElementById('dashboard');
    elements.navItems = document.querySelectorAll('.nav-item');
    elements.views = document.querySelectorAll('.view');
    elements.chatToggle = document.getElementById('chat-toggle');
    elements.chatBody = document.getElementById('chat-body');
    elements.chatInput = document.getElementById('chat-input');
    elements.chatSend = document.getElementById('chat-send');
    elements.chatMessages = document.getElementById('chat-messages');
}

// Loading Animation
function initLoading() {
    setTimeout(() => {
        elements.loading.classList.add('hidden');
        elements.dashboard.classList.remove('hidden');
        
        // Animate widgets in
        document.querySelectorAll('.widget').forEach((widget, i) => {
            widget.style.opacity = '0';
            widget.style.transform = 'translateY(20px)';
            setTimeout(() => {
                widget.style.transition = 'all 0.5s ease';
                widget.style.opacity = '1';
                widget.style.transform = 'translateY(0)';
            }, i * 100);
        });
    }, 3000);
}

// Navigation
function initNavigation() {
    elements.navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.dataset.view;
            switchView(view);
            
            // Update active state
            elements.navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function switchView(viewName) {
    state.currentView = viewName;
    
    elements.views.forEach(view => {
        view.classList.remove('active');
    });
    
    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) {
        targetView.classList.add('active');
    }
}

// Widgets
function initWidgets() {
    // Portfolio widget update
    updatePortfolio();
    
    // SOL price widget
    updateSOLPrice();
    
    // Agent status
    updateAgentStatus();
    
    // Quick actions
    initQuickActions();
}

function updatePortfolio() {
    const valueEl = document.getElementById('portfolio-value');
    const changeEl = document.getElementById('portfolio-change');
    
    if (valueEl) {
        valueEl.textContent = `$${state.portfolio.total.toFixed(2)}`;
    }
    
    if (changeEl) {
        const sign = state.portfolio.change >= 0 ? '+' : '';
        changeEl.textContent = `${sign}${state.portfolio.change}%`;
        changeEl.className = `change ${state.portfolio.change >= 0 ? 'positive' : 'negative'}`;
    }
}

function updateSOLPrice() {
    const priceEl = document.getElementById('sol-price');
    const changeEl = document.getElementById('sol-change');
    
    if (priceEl) {
        priceEl.textContent = `$${state.sol.price.toFixed(2)}`;
    }
    
    if (changeEl) {
        const sign = state.sol.change >= 0 ? '+' : '';
        changeEl.textContent = `${sign}${state.sol.change}%`;
        changeEl.className = `change ${state.sol.change >= 0 ? 'positive' : 'negative'}`;
    }
}

function updateAgentStatus() {
    const agentItems = document.querySelectorAll('.agent-item');
    
    agentItems.forEach((item, index) => {
        const agent = state.agents[index];
        if (agent) {
            const statusEl = item.querySelector('.agent-status');
            if (statusEl) {
                statusEl.style.color = agent.status === 'active' ? 'var(--accent-green)' : 'var(--accent-red)';
            }
        }
    });
}

function initQuickActions() {
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            handleQuickAction(action);
        });
    });
}

function handleQuickAction(action) {
    switch(action) {
        case 'scan-receipt':
            addChatMessage('user', 'Scan a receipt');
            addChatMessage('assistant', '📷 Open your camera and take a photo of the receipt. I\'ll extract all the details automatically.');
            break;
        case 'generate-tweet':
            addChatMessage('user', 'Generate a tweet');
            addChatMessage('assistant', '🐦 I\'ll create a tweet about your copy trading journey with the latest SOL price. One moment...');
            setTimeout(() => {
                addChatMessage('assistant', 'Here\'s your tweet:\n\n📈 SOL: $' + state.sol.price.toFixed(2) + ' (' + (state.sol.change >= 0 ? '+' : '') + state.sol.change.toFixed(2) + '%)\n\nCopy trading day 32.\n\nNo stress. Just signals. #SOL #Crypto');
            }, 1500);
            break;
        case 'check-markets':
            addChatMessage('user', 'Check markets');
            addChatMessage('assistant', '📊 SOL is up ' + state.sol.change.toFixed(2) + '% today at $' + state.sol.price.toFixed(2) + '. Your portfolio is up $' + state.portfolio.changeAmount.toFixed(2) + ' (' + state.portfolio.change.toFixed(1) + '%). Looking good!');
            break;
        case 'add-task':
            addChatMessage('user', 'Add a task');
            addChatMessage('assistant', '✅ Task added! What would you like to accomplish? I\'ll track it and remind you.');
            break;
    }
}

// AI Chat
function initChat() {
    // Toggle chat
    elements.chatToggle.addEventListener('click', () => {
        elements.chatBody.classList.toggle('hidden');
        elements.chatToggle.textContent = elements.chatBody.classList.contains('hidden') ? '▲' : '▼';
    });
    
    // Send message
    elements.chatSend.addEventListener('click', sendChatMessage);
    elements.chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
}

function sendChatMessage() {
    const text = elements.chatInput.value.trim();
    if (!text) return;
    
    addChatMessage('user', text);
    elements.chatInput.value = '';
    
    // Simulate AI response
    handleAIResponse(text);
}

function addChatMessage(role, text) {
    const messageEl = document.createElement('div');
    messageEl.className = `message ${role}`;
    messageEl.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
    elements.chatMessages.appendChild(messageEl);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function handleAIResponse(text) {
    const lower = text.toLowerCase();
    
    setTimeout(() => {
        if (lower.includes('build') || lower.includes('create') || lower.includes('widget')) {
            addChatMessage('assistant', '🔧 I\'ll build that widget for you! Adding to your dashboard...');
            
            setTimeout(() => {
                addChatMessage('assistant', '✅ Widget created! You can now see it in your dashboard. I can build any tool you need - just ask.');
            }, 2000);
        } else if (lower.includes('price') || lower.includes('sol') || lower.includes('market')) {
            addChatMessage('assistant', `📈 SOL is currently $${state.sol.price.toFixed(2)} (${state.sol.change >= 0 ? '+' : ''}${state.sol.change.toFixed(2)}%). Your portfolio is at $${state.portfolio.total.toFixed(2)}.`);
        } else if (lower.includes('tweet') || lower.includes('twitter') || lower.includes('post')) {
            addChatMessage('assistant', '🐦 I can generate tweets for you. Want me to create one about your copy trading progress or market insights?');
        } else if (lower.includes('help') || lower.includes('what can')) {
            addChatMessage('assistant', '🧠 I can help you with:\n\n• Build custom widgets\n• Check crypto prices\n• Generate tweets\n• Track tasks\n• Scan receipts\n• Monitor copy trading\n\nJust tell me what you need!');
        } else {
            addChatMessage('assistant', '🤔 I understand you want to work on that. Let me process this and get back to you with the best approach.');
        }
    }, 500 + Math.random() * 1000);
}

// Real-time Updates
function startRealTimeUpdates() {
    // Update SOL price every 30 seconds
    setInterval(() => {
        // Simulate price movement
        const movement = (Math.random() - 0.5) * 0.5;
        state.sol.price += movement;
        state.sol.change += movement / state.sol.price * 100;
        
        updateSOLPrice();
        
        // Update portfolio
        state.portfolio.total += movement * 2.8; // Approximate SOL holdings
        state.portfolio.changeAmount = state.portfolio.total - 231.20; // Base amount
        state.portfolio.change = (state.portfolio.changeAmount / 231.20) * 100;
        
        updatePortfolio();
    }, 30000);
    
    // Check for new alerts every minute
    setInterval(() => {
        checkAlerts();
    }, 60000);
}

function checkAlerts() {
    // Simulate alert generation
    if (Math.random() > 0.9) {
        const alerts = [
            { type: 'info', text: 'New trading opportunity detected', time: 'Just now' },
            { type: 'warning', text: 'Market volatility increasing', time: 'Just now' },
            { type: 'success', text: 'Task completed successfully', time: 'Just now' }
        ];
        
        const alert = alerts[Math.floor(Math.random() * alerts.length)];
        state.alerts.unshift(alert);
        
        // Update alert widget
        updateAlertWidget();
    }
}

function updateAlertWidget() {
    const alertList = document.querySelector('.alert-list');
    if (alertList) {
        alertList.innerHTML = state.alerts.map(alert => `
            <div class="alert-item ${alert.type}">
                <span class="alert-icon">${getAlertIcon(alert.type)}</span>
                <span class="alert-text">${alert.text}</span>
                <span class="alert-time">${alert.time}</span>
            </div>
        `).join('');
    }
}

function getAlertIcon(type) {
    switch(type) {
        case 'warning': return '⚠️';
        case 'info': return '💡';
        case 'success': return '✅';
        default: return '📌';
    }
}

// Widget Builder (Dynamic)
function createWidget(type, config) {
    const widget = document.createElement('div');
    widget.className = 'widget';
    widget.id = `widget-${Date.now()}`;
    
    switch(type) {
        case 'chart':
            widget.innerHTML = `
                <div class="widget-header">
                    <h3>${config.title || 'Chart'}</h3>
                    <span class="widget-live">● LIVE</span>
                </div>
                <div class="widget-content">
                    <div class="mini-chart">Chart: ${config.data || 'Loading...'}</div>
                </div>
            `;
            break;
        case 'stats':
            widget.innerHTML = `
                <div class="widget-header">
                    <h3>${config.title || 'Stats'}</h3>
                </div>
                <div class="widget-content">
                    <div class="price-display">
                        <span class="price">${config.value || '0'}</span>
                        <span class="change positive">${config.change || '+0%'}</span>
                    </div>
                </div>
            `;
            break;
        default:
            widget.innerHTML = `
                <div class="widget-header">
                    <h3>${config.title || 'Widget'}</h3>
                </div>
                <div class="widget-content">
                    <p>${config.content || 'Widget content'}</p>
                </div>
            `;
    }
    
    return widget;
}

// Export for global access
window.CortexDashboard = {
    state,
    switchView,
    addChatMessage,
    createWidget,
    updatePortfolio,
    updateSOLPrice
};

console.log('🧠 Cortex Dashboard initialized');
console.log('Version: 1.0.0');
console.log('Agents: 5 active');
console.log('Status: Online');
