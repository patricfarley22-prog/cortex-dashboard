/**
 * Cortex Command Center — Live Briefing System
 * No-fluff, high-performance status dashboard
 */

class CommandCenter {
    constructor() {
        this.data = {
            agents: {
                cortex: { status: 'ACTIVE', load: 34, tasks: 3 },
                apex: { status: 'ACTIVE', load: 12, queue: 0 }
            },
            financial: {
                portfolio: 236.98,
                portfolioChange: 2.5,
                portfolioPnl: -3.02,
                sol: 84.26,
                solChange: 1.08
            },
            operations: [
                { name: 'Twitter Automation', status: 'STANDBY', priority: 'HIGH' },
                { name: 'Dashboard Deploy', status: 'PENDING', priority: 'HIGH' },
                { name: 'Copy Trading', status: 'ACTIVE', priority: 'MEDIUM' },
                { name: 'Market Scan', status: 'EVERY_4H', priority: 'LOW' }
            ],
            alerts: [
                { level: 'WARNING', text: 'Twitter API $100/mo — using browser automation instead' },
                { level: 'WARNING', text: 'Browser automation needs login (waiting for Patric)' },
                { level: 'INFO', text: 'Dashboard built, ready for deployment' }
            ],
            priorities: [
                'Finish X automation tonight',
                'Deploy dashboard to GitHub Pages',
                'Generate first tweet queue',
                'Monitor SOL for entry points',
                'Build receipt processing pipeline'
            ]
        };
    }

    generateBriefing() {
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        return `
╔══════════════════════════════════════════════════════════════╗
║  🧠 CORTEX COMMAND CENTER — LIVE BRIEFING        ${time}      ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  AGENT STATUS                                                ║
║  ├─ Cortex:  ${this.formatStatus(this.data.agents.cortex)}  ║
║  ├─ Apex:    ${this.formatStatus(this.data.agents.apex)}    ║
║  └─ System:  OPERATIONAL                                    ║
║                                                              ║
║  FINANCIAL                                                   ║
║  ├─ Portfolio: $${this.data.financial.portfolio.toFixed(2)} ${this.formatChange(this.data.financial.portfolioChange)}  ║
║  ├─ SOL:       $${this.data.financial.sol.toFixed(2)} ${this.formatChange(this.data.financial.solChange)}        ║
║  └─ P&L:       $${this.data.financial.portfolioPnl.toFixed(2)} (recovering)                    ║
║                                                              ║
║  ACTIVE OPERATIONS                                           ║
${this.formatOperations()}
║                                                              ║
║  TOP 5 PRIORITIES                                            ║
${this.formatPriorities()}
║                                                              ║
║  ALERTS                                                      ║
${this.formatAlerts()}
║                                                              ║
║  NEXT ACTIONS                                                ║
║  • Patric gets home → X automation setup                     ║
║  • Create GitHub repo → Dashboard deployment                 ║
║  • Test auto-post → Validate workflow                        ║
║                                                              ║
╠══════════════════════════════════════════════════════════════╣
║  SYSTEM: OPERATIONAL | READY FOR DEPLOYMENT                 ║
╚══════════════════════════════════════════════════════════════╝
`;
    }

    formatStatus(agent) {
        const status = agent.status === 'ACTIVE' ? '● ACTIVE' : '○ STANDBY';
        const load = `Load: ${agent.load}%`;
        const tasks = agent.tasks !== undefined ? `Tasks: ${agent.tasks}` : `Queue: ${agent.queue}`;
        return `${status} | ${load} | ${tasks}`;
    }

    formatChange(value) {
        if (value >= 0) {
            return `(+${value.toFixed(1)}%)`;
        } else {
            return `(${value.toFixed(1)}%)`;
        }
    }

    formatOperations() {
        return this.data.operations.map(op => {
            const status = this.formatOpStatus(op.status);
            const priority = op.priority.padEnd(8);
            return `║  • ${op.name.padEnd(20)} ${status} [${priority}]  ║`;
        }).join('\n');
    }

    formatOpStatus(status) {
        const map = {
            'ACTIVE': '● ACTIVE  ',
            'STANDBY': '○ STANDBY ',
            'PENDING': '◌ PENDING ',
            'EVERY_4H': '◐ EVERY 4H'
        };
        return map[status] || status;
    }

    formatPriorities() {
        return this.data.priorities.map((p, i) => {
            const num = (i + 1).toString().padStart(2);
            return `║  ${num}. ${p.padEnd(50)}  ║`;
        }).join('\n');
    }

    formatAlerts() {
        return this.data.alerts.map(alert => {
            const symbol = alert.level === 'WARNING' ? '⚠️ ' : alert.level === 'CRITICAL' ? '🔴 ' : '💡 ';
            return `║  ${symbol}${alert.text.padEnd(55)}  ║`;
        }).join('\n');
    }

    // Update data methods
    updateAgent(name, data) {
        if (this.data.agents[name]) {
            Object.assign(this.data.agents[name], data);
        }
    }

    updateFinancial(data) {
        Object.assign(this.data.financial, data);
    }

    addAlert(level, text) {
        this.data.alerts.unshift({ level, text });
        if (this.data.alerts.length > 5) {
            this.data.alerts.pop();
        }
    }

    // Auto-refresh
    startAutoRefresh(callback, interval = 30000) {
        setInterval(() => {
            // Simulate data updates
            this.simulateUpdates();
            if (callback) {
                callback(this.generateBriefing());
            }
        }, interval);
    }

    simulateUpdates() {
        // Random SOL price movement
        const movement = (Math.random() - 0.5) * 0.5;
        this.data.financial.sol += movement;
        this.data.financial.solChange += movement / this.data.financial.sol * 100;

        // Update portfolio
        this.data.financial.portfolio += movement * 2.8;
        this.data.financial.portfolioChange = ((this.data.financial.portfolio - 231.20) / 231.20) * 100;
    }
}

// Initialize
const commandCenter = new CommandCenter();

// Export
window.CommandCenter = commandCenter;

console.log('🧠 Command Center initialized');
console.log('Type: commandCenter.generateBriefing()');
