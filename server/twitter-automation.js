/**
 * Twitter Automation Engine
 * Generates and queues tweets automatically
 */

const fs = require('fs');
const path = require('path');

class TwitterAutomation {
    constructor() {
        this.dataDir = path.join(__dirname, '..', 'data', 'twitter');
        this.queueFile = path.join(this.dataDir, 'queue.json');
        this.historyFile = path.join(this.dataDir, 'history.json');
        this.templatesFile = path.join(this.dataDir, 'templates.json');
        
        this.ensureDirectories();
        this.loadData();
    }
    
    ensureDirectories() {
        if (!fs.existsSync(this.dataDir)) {
            fs.mkdirSync(this.dataDir, { recursive: true });
        }
    }
    
    loadData() {
        // Queue
        if (fs.existsSync(this.queueFile)) {
            this.queue = JSON.parse(fs.readFileSync(this.queueFile, 'utf8'));
        } else {
            this.queue = { tweets: [], lastGenerated: null };
        }
        
        // History
        if (fs.existsSync(this.historyFile)) {
            this.history = JSON.parse(fs.readFileSync(this.historyFile, 'utf8'));
        } else {
            this.history = { tweets: [], totalPosted: 0 };
        }
        
        // Templates
        if (fs.existsSync(this.templatesFile)) {
            this.templates = JSON.parse(fs.readFileSync(this.templatesFile, 'utf8'));
        } else {
            this.initTemplates();
        }
    }
    
    initTemplates() {
        this.templates = {
            market: [
                '📈 {token}: ${price} ({change}%)\n\nCopy trading day {day}.\n\nNo stress. Just signals. #{token} #Crypto',
                'Market update:\n• {token}: ${price}\n• Change: {change}%\n• Portfolio: ${balance}\n\nHODLing strong. 💪',
                '{token} looking {direction} today.\n\n${price} ({change}%)\n\nNot financial advice. Just observing. 🧐'
            ],
            insight: [
                'The best time to start copy trading was yesterday. The second best time? Right after you finish reading this.\n\n#CopyTrading #BuildInPublic',
                'I don\'t watch charts. I watch results. 79% win rate speaks louder than any technical analysis.\n\n#TradingTips #DeFi',
                'Small accounts grow slow. But they grow. $240 → $500 → $1K → $10K. Patience is the alpha.\n\n#GrowthMindset #Crypto',
                'Building in public means showing the losses too. Down $3 today, up $30 tomorrow. It\'s all part of it.\n\n#Transparency',
                'Every trader I copied had one thing in common: they survived long enough to get good.\n\n#LongTerm #CopyTrading'
            ],
            cta: [
                'What if I told you there\'s a way to trade crypto without:\n\n❌ Staring at charts\n❌ Emotional decisions\n❌ Learning technical analysis\n\nJust copy proven traders.\n\nDM me "COPY" and I\'ll show you exactly how.\n\n#CryptoTrading #PassiveIncome',
                'Day job: 12 hour shifts\nSide project: AI automation business\n\nNot fancy. Just useful.\n\nOne-click approval. Done.\n\n#SideHustle #Automation',
                'Looking for beta testers.\n\nOwn a local business?\nGet Google/Yelp reviews?\nDon\'t have time to respond?\n\nI\'ll set you up free for 30 days.\n\nDM me.\n\n#BetaTesters #LocalBusiness'
            ],
            portfolio: [
                'Starting balance: $240\nCurrent balance: ${balance}\nP&L: ${pnl}\n\nWhy? Lead trader got liquidated on a position.\n\nThat\'s copy trading. You eat the wins AND the losses.\n\nStill up overall because I\'m patient.\n\n#CopyTrading #RealTalk',
                'My lead trader\'s stats:\n\n• Account: ${traderBalance}\n• {trades} trades over {days} days\n• {winRate}% win rate\n• Total P&L: +${traderPnl}\n\nI don\'t need to be smarter than them.\n\nI just need to copy them.\n\n#CopyTrading #Hyperliquid'
            ]
        };
        
        this.saveTemplates();
    }
    
    saveTemplates() {
        fs.writeFileSync(this.templatesFile, JSON.stringify(this.templates, null, 2));
    }
    
    saveQueue() {
        fs.writeFileSync(this.queueFile, JSON.stringify(this.queue, null, 2));
    }
    
    saveHistory() {
        fs.writeFileSync(this.historyFile, JSON.stringify(this.history, null, 2));
    }
    
    async generateDailyTweets(solPrice = 84.26, solChange = 1.08, balance = 236.98) {
        const day = Math.floor((Date.now() - new Date('2026-03-30').getTime()) / 86400000);
        const pnl = (balance - 240).toFixed(2);
        
        const tweets = [];
        
        // Market tweet
        const marketTemplate = this.templates.market[0];
        tweets.push({
            id: `tweet-${Date.now()}-1`,
            text: marketTemplate
                .replace('{token}', 'SOL')
                .replace('{price}', solPrice.toFixed(2))
                .replace('{change}', (solChange >= 0 ? '+' : '') + solChange.toFixed(2))
                .replace('{day}', day)
                .replace('{balance}', balance.toFixed(2))
                .replace('{direction}', solChange >= 0 ? 'bullish' : 'bearish'),
            type: 'market',
            scheduled: '09:00'
        });
        
        // Insight tweet
        const insightTemplate = this.templates.insight[Math.floor(Math.random() * this.templates.insight.length)];
        tweets.push({
            id: `tweet-${Date.now()}-2`,
            text: insightTemplate,
            type: 'insight',
            scheduled: '13:00'
        });
        
        // CTA tweet
        const ctaTemplate = this.templates.cta[Math.floor(Math.random() * this.templates.cta.length)];
        tweets.push({
            id: `tweet-${Date.now()}-3`,
            text: ctaTemplate,
            type: 'cta',
            scheduled: '19:00'
        });
        
        // Update queue
        this.queue.tweets = tweets;
        this.queue.lastGenerated = new Date().toISOString();
        this.saveQueue();
        
        return tweets;
    }
    
    getQueue() {
        return this.queue;
    }
    
    getHistory() {
        return this.history;
    }
    
    markAsPosted(tweetId) {
        const tweet = this.queue.tweets.find(t => t.id === tweetId);
        if (tweet) {
            tweet.posted = true;
            tweet.postedAt = new Date().toISOString();
            
            this.history.tweets.push(tweet);
            this.history.totalPosted++;
            
            this.saveQueue();
            this.saveHistory();
        }
    }
    
    getStats() {
        return {
            queued: this.queue.tweets.filter(t => !t.posted).length,
            posted: this.history.totalPosted,
            lastGenerated: this.queue.lastGenerated,
            templates: Object.keys(this.templates).length
        };
    }
}

module.exports = TwitterAutomation;
