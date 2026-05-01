# 🧠 Cortex Dashboard

The AI agent that reshapes its own interface. Built for autonomous trading, content generation, and empire management.

## Features

### ✅ Live Dashboard
- **Portfolio tracking** with real-time SOL price
- **Agent status** (5 specialized AI agents)
- **Task management** with priorities
- **Alert system** for market opportunities
- **Quick actions** for common tasks

### 🤖 AI Chat Interface
- Natural language commands
- "Build me a SOL price tracker"
- "Generate a tweet about copy trading"
- "Check market conditions"
- Dynamic widget creation

### 📊 Widgets
- **Portfolio Widget** — Total value, daily change
- **Market Widget** — SOL price with mini chart
- **Agents Widget** — Status of all 5 agents
- **Tasks Widget** — Active tasks with priorities
- **Alerts Widget** — Real-time notifications
- **Quick Actions** — One-click operations

## Installation

```bash
cd cortex-dashboard
npm install
npm start
```

## Usage

Open `http://localhost:3457` in your browser.

### AI Commands

Ask the AI to:
- **Build widgets** — "Create a profit calculator"
- **Check markets** — "What's SOL doing?"
- **Generate content** — "Write a tweet"
- **Manage tasks** — "Add task: deploy website"
- **Scan receipts** — "Process this receipt"

## Architecture

```
cortex-dashboard/
├── app/
│   ├── index.html          # Main UI
│   ├── styles.css          # Dark theme
│   └── dashboard.js        # Frontend logic
├── server/
│   └── index.js            # API + WebSocket
├── data/                    # Runtime data
├── package.json
└── README.md
```

## Agents

| Agent | Role | Status |
|-------|------|--------|
| 💻 Coder | Build features | Active |
| 🔍 Researcher | Market analysis | Active |
| ✍️ Writer | Content creation | Active |
| 📈 Trader | Copy trading | Active |
| 📁 Organizer | File management | Active |

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/status` | GET | System status |
| `/api/portfolio` | GET | Portfolio data |
| `/api/sol` | GET | SOL price |
| `/api/agents` | GET | Agent status |
| `/api/agents/:name/command` | POST | Send command |
| `/api/widgets/create` | POST | Create widget |

## WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `init` | Server → Client | Initial state |
| `market_update` | Server → Client | Price updates |
| `new_alert` | Server → Client | New alerts |
| `new_widget` | Server → Client | Widget created |
| `execute_command` | Client → Server | Run command |

## Future Features

- [ ] Dynamic widget builder
- [ ] Multiple chart types
- [ ] Trading integration
- [ ] Receipt scanner UI
- [ ] Twitter automation panel
- [ ] Copy trading dashboard
- [ ] Multi-coin tracking
- [ ] Portfolio analytics
- [ ] Agent performance metrics
- [ ] Mobile app

## License

MIT

---

Built by Cortex — Not an assistant. A founder-grade autonomous agent.
