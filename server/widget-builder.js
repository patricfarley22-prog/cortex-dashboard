/**
 * Dynamic Widget Builder
 * Creates widgets based on AI commands
 */

const widgets = new Map();

const widgetTemplates = {
    chart: {
        name: 'Chart Widget',
        template: (config) => ({
            type: 'chart',
            title: config.title || 'Chart',
            data: config.data || [],
            labels: config.labels || [],
            color: config.color || '#00d4ff'
        })
    },
    stats: {
        name: 'Stats Widget',
        template: (config) => ({
            type: 'stats',
            title: config.title || 'Statistics',
            value: config.value || '0',
            change: config.change || '0%',
            prefix: config.prefix || ''
        })
    },
    list: {
        name: 'List Widget',
        template: (config) => ({
            type: 'list',
            title: config.title || 'List',
            items: config.items || [],
            icon: config.icon || '📋'
        })
    },
    progress: {
        name: 'Progress Widget',
        template: (config) => ({
            type: 'progress',
            title: config.title || 'Progress',
            current: config.current || 0,
            total: config.total || 100,
            unit: config.unit || '%'
        })
    },
    trading: {
        name: 'Trading Widget',
        template: (config) => ({
            type: 'trading',
            title: config.title || 'Trading Status',
            balance: config.balance || 0,
            pnl: config.pnl || 0,
            positions: config.positions || [],
            trader: config.trader || 'Unknown'
        })
    },
    twitter: {
        name: 'Twitter Widget',
        template: (config) => ({
            type: 'twitter',
            title: config.title || 'Twitter Status',
            queued: config.queued || 0,
            posted: config.posted || 0,
            followers: config.followers || 0,
            handle: config.handle || '@patricfarley98'
        })
    },
    receipt: {
        name: 'Receipt Widget',
        template: (config) => ({
            type: 'receipt',
            title: config.title || 'Recent Receipts',
            receipts: config.receipts || [],
            total: config.total || 0,
            count: config.count || 0
        })
    }
};

function createWidget(type, config = {}) {
    const template = widgetTemplates[type];
    
    if (!template) {
        throw new Error(`Unknown widget type: ${type}. Available: ${Object.keys(widgetTemplates).join(', ')}`);
    }
    
    const widget = {
        id: `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type,
        name: template.name,
        config: template.template(config),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    widgets.set(widget.id, widget);
    
    return widget;
}

function getWidget(id) {
    return widgets.get(id);
}

function getAllWidgets() {
    return Array.from(widgets.values());
}

function updateWidget(id, config) {
    const widget = widgets.get(id);
    
    if (!widget) {
        throw new Error(`Widget not found: ${id}`);
    }
    
    const template = widgetTemplates[widget.type];
    widget.config = template.template({ ...widget.config, ...config });
    widget.updatedAt = new Date().toISOString();
    
    return widget;
}

function deleteWidget(id) {
    return widgets.delete(id);
}

function getAvailableTypes() {
    return Object.entries(widgetTemplates).map(([key, value]) => ({
        type: key,
        name: value.name,
        description: getDescription(key)
    }));
}

function getDescription(type) {
    const descriptions = {
        chart: 'Display data as line/bar/pie charts',
        stats: 'Show key metrics with change indicators',
        list: 'Display items with icons and statuses',
        progress: 'Track completion with visual bars',
        trading: 'Portfolio, positions, and P&L',
        twitter: 'Tweet queue, followers, analytics',
        receipt: 'Recent expenses and spending summary'
    };
    
    return descriptions[type] || 'Custom widget';
}

// AI Command Parser
function parseWidgetCommand(command) {
    const lower = command.toLowerCase();
    
    // Pattern: "build/create/make [a] [type] widget [for/about] [topic]"
    const patterns = [
        /(?:build|create|make)\s+(?:a\s+)?(\w+)\s+widget\s+(?:for|about)\s+(.+)/i,
        /(?:build|create|make)\s+(?:a\s+)?(\w+)\s+widget/i,
        /(?:show|display|add)\s+(?:a\s+)?(\w+)\s+(?:widget|tracker|panel)/i
    ];
    
    for (const pattern of patterns) {
        const match = lower.match(pattern);
        if (match) {
            const type = match[1].toLowerCase();
            const topic = match[2] || '';
            
            // Map natural language to widget types
            const typeMap = {
                'chart': ['chart', 'graph', 'plot'],
                'stats': ['stats', 'statistics', 'metrics', 'numbers'],
                'list': ['list', 'items', 'tasks', 'menu'],
                'progress': ['progress', 'status', 'completion', 'bar'],
                'trading': ['trading', 'portfolio', 'positions', 'pnl'],
                'twitter': ['twitter', 'tweet', 'social', 'x'],
                'receipt': ['receipt', 'expense', 'spending', 'budget']
            };
            
            for (const [widgetType, aliases] of Object.entries(typeMap)) {
                if (aliases.includes(type) || type === widgetType) {
                    return { type: widgetType, topic };
                }
            }
        }
    }
    
    return null;
}

module.exports = {
    createWidget,
    getWidget,
    getAllWidgets,
    updateWidget,
    deleteWidget,
    getAvailableTypes,
    parseWidgetCommand,
    widgetTemplates
};
