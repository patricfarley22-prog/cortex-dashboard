# 🧠 Cortex Command Center

## Live Briefing System

### Usage

```javascript
// Generate briefing
commandCenter.generateBriefing()

// Update data
commandCenter.updateAgent('cortex', { load: 45, tasks: 5 });
commandCenter.updateFinancial({ sol: 85.00, solChange: 2.5 });

// Add alert
commandCenter.addAlert('WARNING', 'SOL up 10% - take profit');

// Auto-refresh
commandCenter.startAutoRefresh((briefing) => {
    console.log(briefing);
}, 30000);
```

### Output Format

```
╔══════════════════════════════════════════════════════════════╗
║  🧠 CORTEX COMMAND CENTER — LIVE BRIEFING        12:18      ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  AGENT STATUS                                                ║
║  ├─ Cortex:  ● ACTIVE | Load: 34% | Tasks: 3             ║
║  ├─ Apex:    ● ACTIVE | Load: 12% | Queue: 0               ║
║  └─ System:  OPERATIONAL                                    ║
║                                                              ║
║  FINANCIAL                                                   ║
║  ├─ Portfolio: $236.98 (+2.5%)                              ║
║  ├─ SOL:       $84.26 (+1.1%)                              ║
║  └─ P&L:       -$3.02 (recovering)                           ║
║                                                              ║
║  ACTIVE OPERATIONS                                           ║
║  • Twitter Automation    ○ STANDBY  [HIGH    ]            ║
║  • Dashboard Deploy      ◌ PENDING  [HIGH    ]            ║
║  • Copy Trading          ● ACTIVE    [MEDIUM  ]            ║
║  • Market Scan           ◐ EVERY 4H  [LOW     ]            ║
║                                                              ║
║  TOP 5 PRIORITIES                                            ║
║  01. Finish X automation tonight                             ║
║  02. Deploy dashboard to GitHub Pages                      ║
║  03. Generate first tweet queue                              ║
║  04. Monitor SOL for entry points                            ║
║  05. Build receipt processing pipeline                       ║
║                                                              ║
║  ALERTS                                                      ║
║  ⚠️ Twitter API $100/mo — using browser automation instead   ║
║  ⚠️ Browser automation needs login (waiting for Patric)      ║
║  💡 Dashboard built, ready for deployment                    ║
║                                                              ║
║  NEXT ACTIONS                                                ║
║  • Patric gets home → X automation setup                     ║
║  • Create GitHub repo → Dashboard deployment                   ║
║  • Test auto-post → Validate workflow                          ║
║                                                              ║
╠══════════════════════════════════════════════════════════════╣
║  SYSTEM: OPERATIONAL | READY FOR DEPLOYMENT                 ║
╚══════════════════════════════════════════════════════════════╝
```

### Features

- **Real-time updates** — Auto-refresh every 30 seconds
- **Live data** — SOL price, portfolio, agent status
- **Priority tracking** — Top 5 moves visible
- **Alert system** — Warnings, info, critical
- **Clean format** — No fluff, maximum data density

### Integration

Add to dashboard:
```html
<script src="briefing.js"></script>
<div id="command-center"></div>
<script>
document.getElementById('command-center').textContent = commandCenter.generateBriefing();
</script>
```

### Trigger Words

Say to activate:
- "Dashboard"
- "Briefing"
- "Status"
- "Command center"

---

**Built:** 2026-05-01
**Status:** Ready for integration
