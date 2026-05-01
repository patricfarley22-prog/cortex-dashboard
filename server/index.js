const express = require('express');
const path = require('path');
const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');

const WidgetBuilder = require('./widget-builder');
const TradingIntegration = require('./trading-integration');
const TwitterAutomation = require('./twitter-automation');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const trading = new TradingIntegration();
const twitter = new TwitterAutomation();

// Port
const PORT = process.env.PORT || 3457;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'app')));

// Data directory
const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// In-memory state
const state = {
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
    alerts: []
};

// WebSocket connections
const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    console.log('Client connected');
    
    // Send initial state
    ws.send(JSON.stringify({
        type: 'init',
        data: state
    }));
    
    ws.on('message', (message) => {
        try {
            const data = JSON.parse(message);
            handleWebSocketMessage(ws, data);
        } catch (e) {
            console.error('Invalid WebSocket message:', e);
        }
    });
    
    ws.on('close', () => {
        clients.delete(ws);
        console.log('Client disconnected');
    });
});

function handleWebSocketMessage(ws, data) {
    switch(data.type) {
        case 'ping':
            ws.send(JSON.stringify({ type: 'pong' }));
            break;
        case 'get_state':
            ws.send(JSON.stringify({ type: 'state', data: state }));
            break;
        case 'execute_command':
            executeCommand(ws, data.command);
            break;
        default:
            ws.send(JSON.stringify({ type: 'error', message: 'Unknown command' }));
    }
}

function executeCommand(ws, command) {
    // Simulate command execution
    setTimeout(() => {
        ws.send(JSON.stringify({
            type: 'command_result',
            command: command,
            result: `Executed: ${command}`,
            timestamp: new Date().toISOString()
        }));
    }, 1000);
}

function broadcast(message) {
    clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(message));
        }
    });
}

// REST API
app.get('/api/status', (req, res) => {
    res.json({
        status: 'online',
        version: '1.0.0',
        uptime: process.uptime(),
        agents: state.agents.length,
        connections: clients.size
    });
});

app.get('/api/portfolio', (req, res) => {
    res.json(state.portfolio);
});

app.get('/api/sol', async (req, res) => {
    try {
        // Fetch real SOL price
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true');
        const data = await response.json();
        
        state.sol.price = data.solana?.usd || state.sol.price;
        state.sol.change = data.solana?.usd_24h_change || state.sol.change;
        
        res.json(state.sol);
    } catch (e) {
        res.json(state.sol);
    }
});

app.get('/api/agents', (req, res) => {
    res.json(state.agents);
});

app.get('/api/alerts', (req, res) => {
    res.json(state.alerts);
});

app.post('/api/agents/:name/command', (req, res) => {
    const { name } = req.params;
    const { command } = req.body;
    
    const agent = state.agents.find(a => a.name.toLowerCase() === name.toLowerCase());
    
    if (!agent) {
        return res.status(404).json({ error: 'Agent not found' });
    }
    
    // Broadcast command to all clients
    broadcast({
        type: 'agent_command',
        agent: name,
        command: command,
        timestamp: new Date().toISOString()
    });
    
    res.json({ success: true, message: `Command sent to ${name}` });
});

// Widget builder endpoint
app.post('/api/widgets/create', (req, res) => {
    const { type, config } = req.body;
    
    const widget = {
        id: `widget-${Date.now()}`,
        type,
        config,
        createdAt: new Date().toISOString()
    };
    
    // Broadcast new widget
    broadcast({
        type: 'new_widget',
        widget
    });
    
    res.json({ success: true, widget });
});

// Widget Builder API
app.get('/api/widgets/types', (req, res) => {
    res.json(WidgetBuilder.getAvailableTypes());
});

app.post('/api/widgets/create', (req, res) => {
    const { type, config } = req.body;
    
    try {
        const widget = WidgetBuilder.createWidget(type, config);
        
        broadcast({
            type: 'new_widget',
            widget
        });
        
        res.json({ success: true, widget });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

app.get('/api/widgets/:id', (req, res) => {
    const widget = WidgetBuilder.getWidget(req.params.id);
    if (widget) {
        res.json(widget);
    } else {
        res.status(404).json({ error: 'Widget not found' });
    }
});

app.put('/api/widgets/:id', (req, res) => {
    try {
        const widget = WidgetBuilder.updateWidget(req.params.id, req.body);
        res.json({ success: true, widget });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// Trading API
app.get('/api/trading/balance', async (req, res) => {
    const data = await trading.getAccountBalance(req.query.wallet);
    res.json(data);
});

app.get('/api/trading/lead', async (req, res) => {
    const data = await trading.getLeadTraderStats(req.query.address);
    res.json(data);
});

app.get('/api/trading/positions', async (req, res) => {
    const data = await trading.getPositions();
    res.json(data);
});

app.get('/api/trading/trades', async (req, res) => {
    const data = await trading.getRecentTrades(req.query.limit);
    res.json(data);
});

// Twitter API
app.post('/api/twitter/generate', async (req, res) => {
    const { solPrice, solChange, balance } = req.body;
    const tweets = await twitter.generateDailyTweets(solPrice, solChange, balance);
    res.json({ success: true, tweets });
});

app.get('/api/twitter/queue', (req, res) => {
    res.json(twitter.getQueue());
});

app.get('/api/twitter/history', (req, res) => {
    res.json(twitter.getHistory());
});

app.post('/api/twitter/posted', (req, res) => {
    const { tweetId } = req.body;
    twitter.markAsPosted(tweetId);
    res.json({ success: true });
});

app.get('/api/twitter/stats', (req, res) => {
    res.json(twitter.getStats());
});

// AI Command Parser
app.post('/api/ai/command', (req, res) => {
    const { command } = req.body;
    const parsed = WidgetBuilder.parseWidgetCommand(command);
    
    if (parsed) {
        try {
            const widget = WidgetBuilder.createWidget(parsed.type, { title: parsed.topic });
            res.json({
                success: true,
                action: 'create_widget',
                widget,
                message: `Created ${parsed.type} widget for ${parsed.topic}`
            });
        } catch (e) {
            res.status(400).json({ error: e.message });
        }
    } else {
        res.json({
            success: false,
            message: 'Could not parse command. Try: "Build a trading widget for SOL"'
        });
    }
});

// Start server
server.listen(PORT, () => {
    console.log(`🧠 Cortex Dashboard running on http://localhost:${PORT}`);
    console.log(`WebSocket server active`);
    console.log(`Agents: ${state.agents.length} online`);
});

// Simulate market updates
setInterval(() => {
    // Random SOL price movement
    const movement = (Math.random() - 0.5) * 0.5;
    state.sol.price += movement;
    state.sol.change += movement / state.sol.price * 100;
    
    // Update portfolio
    state.portfolio.total += movement * 2.8;
    state.portfolio.changeAmount = state.portfolio.total - 231.20;
    state.portfolio.change = (state.portfolio.changeAmount / 231.20) * 100;
    
    // Broadcast update
    broadcast({
        type: 'market_update',
        data: {
            sol: state.sol,
            portfolio: state.portfolio
        }
    });
}, 30000);

// Simulate occasional alerts
setInterval(() => {
    if (Math.random() > 0.8) {
        const alert = {
            id: `alert-${Date.now()}`,
            type: ['warning', 'info', 'success'][Math.floor(Math.random() * 3)],
            text: [
                'New trading opportunity detected',
                'Market volatility increasing',
                'Task completed successfully',
                'New gem found on Solana'
            ][Math.floor(Math.random() * 4)],
            time: 'Just now',
            timestamp: new Date().toISOString()
        };
        
        state.alerts.unshift(alert);
        if (state.alerts.length > 10) state.alerts.pop();
        
        broadcast({
            type: 'new_alert',
            alert
        });
    }
}, 60000);

module.exports = { app, server, wss };
