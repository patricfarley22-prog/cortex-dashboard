/**
 * Twitter Panel - Tweet Generation and Management
 */

class TwitterPanel {
    constructor() {
        this.data = {
            queued: [],
            posted: [],
            followers: 0,
            handle: '@patricfarley98'
        };
        
        this.container = null;
    }
    
    init() {
        this.createPanel();
        this.loadQueue();
        this.initEventListeners();
    }
    
    createPanel() {
        // Add Twitter section to sidebar
        const sidebar = document.querySelector('.sidebar .nav');
        
        const twitterSection = document.createElement('div');
        twitterSection.className = 'nav-section';
        twitterSection.innerHTML = `
            <h3>Social</h3>
            <a href="#" class="nav-item" data-view="twitter">
                <span class="nav-icon">🐦</span>
                <span>Twitter/X</span>
            </a>
            <a href="#" class="nav-item" data-view="content">
                <span class="nav-icon">✍️</span>
                <span>Content</span>
            </a>
        `;
        
        sidebar.appendChild(twitterSection);
        
        // Create Twitter view
        const mainContent = document.querySelector('.main-content');
        
        const twitterView = document.createElement('div');
        twitterView.id = 'twitter-view';
        twitterView.className = 'view';
        twitterView.innerHTML = this.getTwitterHTML();
        
        mainContent.appendChild(twitterView);
    }
    
    getTwitterHTML() {
        return `
            <div class="view-header">
                <h1>🐦 Twitter Automation</h1>
                <p class="view-subtitle">Generate and manage tweets automatically</p>
            </div>
            
            <div class="widget-grid">
                <div class="widget">
                    <div class="widget-header">
                        <h3>📊 Stats</h3>
                    </div>
                    <div class="widget-content">
                        <div class="twitter-stats-grid">
                            <div class="stat-box">
                                <span class="stat-value" id="twitter-queued">0</span>
                                <span class="stat-label">Queued</span>
                            </div>
                            <div class="stat-box">
                                <span class="stat-value" id="twitter-posted">0</span>
                                <span class="stat-label">Posted</span>
                            </div>
                            <div class="stat-box">
                                <span class="stat-value" id="twitter-followers">0</span>
                                <span class="stat-label">Followers</span>
                            </div>
                        </div>
                        <div class="twitter-handle">@${this.data.handle}</div>
                    </div>
                </div>
                
                <div class="widget widget-large">
                    <div class="widget-header">
                        <h3>📝 Tweet Queue</h3>
                        <button class="btn-generate" id="generate-tweets-btn">Generate Daily</button>
                    </div>
                    <div class="widget-content">
                        <div class="tweet-queue" id="tweet-queue">
                            <div class="empty-state">
                                <span>No tweets queued. Click "Generate Daily" to create.</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="widget widget-wide">
                    <div class="widget-header">
                        <h3>✍️ Content Templates</h3>
                    </div>
                    <div class="widget-content">
                        <div class="template-list">
                            <div class="template-item" data-type="market">
                                <span class="template-icon">📈</span>
                                <span class="template-name">Market Update</span>
                                <span class="template-desc">SOL price + portfolio</span>
                            </div>
                            <div class="template-item" data-type="insight">
                                <span class="template-icon">💡</span>
                                <span class="template-name">Insight</span>
                                <span class="template-desc">Trading wisdom</span>
                            </div>
                            <div class="template-item" data-type="cta">
                                <span class="template-icon">📢</span>
                                <span class="template-name">Call to Action</span>
                                <span class="template-desc">Engagement post</span>
                            </div>
                            <div class="template-item" data-type="portfolio">
                                <span class="template-icon">💰</span>
                                <span class="template-name">Portfolio</span>
                                <span class="template-desc">P&L update</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    async loadQueue() {
        try {
            const response = await fetch('/api/twitter/queue');
            const data = await response.json();
            
            if (data.tweets) {
                this.data.queued = data.tweets;
                this.renderQueue();
            }
        } catch (e) {
            console.error('TwitterPanel loadQueue error:', e);
        }
    }
    
    async generateTweets() {
        const btn = document.getElementById('generate-tweets-btn');
        btn.textContent = 'Generating...';
        btn.disabled = true;
        
        try {
            const response = await fetch('/api/twitter/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    solPrice: 84.26,
                    solChange: 1.08,
                    balance: 236.98
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                this.data.queued = data.tweets;
                this.renderQueue();
                
                // Update stats
                document.getElementById('twitter-queued').textContent = data.tweets.length;
            }
        } catch (e) {
            console.error('TwitterPanel generateTweets error:', e);
        } finally {
            btn.textContent = 'Generate Daily';
            btn.disabled = false;
        }
    }
    
    renderQueue() {
        const queue = document.getElementById('tweet-queue');
        
        if (this.data.queued.length === 0) {
            queue.innerHTML = `
                <div class="empty-state">
                    <span>No tweets queued. Click "Generate Daily" to create.</span>
                </div>
            `;
            return;
        }
        
        queue.innerHTML = this.data.queued.map((tweet, index) => `
            <div class="tweet-item" data-id="${tweet.id}">
                <div class="tweet-number">${index + 1}</div>
                <div class="tweet-content">
                    <pre>${tweet.text}</pre>
                </div>
                <div class="tweet-meta">
                    <span class="tweet-type">${tweet.type}</span>
                    <span class="tweet-time">${tweet.scheduled}</span>
                </div>
                <div class="tweet-actions">
                    <button class="btn-copy" data-id="${tweet.id}">📋</button>
                    <button class="btn-post" data-id="${tweet.id}">🚀</button>
                    <button class="btn-delete" data-id="${tweet.id}">🗑️</button>
                </div>
            </div>
        `).join('');
        
        // Add event listeners
        queue.querySelectorAll('.btn-copy').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                this.copyTweet(id);
            });
        });
        
        queue.querySelectorAll('.btn-post').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                this.markPosted(id);
            });
        });
    }
    
    copyTweet(id) {
        const tweet = this.data.queued.find(t => t.id === id);
        if (tweet) {
            navigator.clipboard.writeText(tweet.text);
            
            // Show notification
            this.showNotification('Tweet copied to clipboard!');
        }
    }
    
    async markPosted(id) {
        try {
            await fetch('/api/twitter/posted', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tweetId: id })
            });
            
            // Remove from queue
            this.data.queued = this.data.queued.filter(t => t.id !== id);
            this.renderQueue();
            
            // Update stats
            const stats = await fetch('/api/twitter/stats').then(r => r.json());
            document.getElementById('twitter-queued').textContent = stats.queued;
            document.getElementById('twitter-posted').textContent = stats.posted;
            
            this.showNotification('Tweet marked as posted!');
        } catch (e) {
            console.error('TwitterPanel markPosted error:', e);
        }
    }
    
    showNotification(message) {
        const notif = document.createElement('div');
        notif.className = 'notification';
        notif.textContent = message;
        document.body.appendChild(notif);
        
        setTimeout(() => {
            notif.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notif.classList.remove('show');
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }
    
    initEventListeners() {
        const generateBtn = document.getElementById('generate-tweets-btn');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateTweets());
        }
    }
}

// Initialize
const twitterPanel = new TwitterPanel();

// Export
window.TwitterPanel = twitterPanel;

console.log('🐦 Twitter Panel initialized');
