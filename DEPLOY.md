# Deploy to GitHub Pages

## Quick Deploy

```bash
# 1. Create GitHub repo: cortex-dashboard
# 2. Initialize git
git init
git add .
git commit -m "Initial Cortex Dashboard"

# 3. Add remote
git remote add origin https://github.com/YOUR_USERNAME/cortex-dashboard.git

# 4. Push
git branch -M main
git push -u origin main

# 5. Enable GitHub Pages in repo settings
#    - Source: Deploy from a branch
#    - Branch: main
#    - Folder: / (root)

# 6. Your dashboard will be at:
#    https://YOUR_USERNAME.github.io/cortex-dashboard
```

## API Integration

Since GitHub Pages is static, API calls need to be proxied or use serverless functions.

**Option 1: Netlify/Vercel (Recommended)**
- Full server support
- Free tier
- Deploy in 1 click

**Option 2: Glitch**
- Node.js support
- Free forever
- Good for development

**Option 3: Railway/Render**
- Full server support
- Free tier available
- Professional hosting

## Recommended Setup

1. **Frontend:** GitHub Pages (free, fast)
2. **Backend:** Glitch or Render (free tier)
3. **API URL:** Set in dashboard.js

```javascript
// dashboard.js
const API_URL = 'https://your-backend.glitch.me';
```

## Environment Variables

Create `.env` file:

```
PORT=3457
API_URL=https://your-backend.glitch.me
```

## Monitoring

- Uptime: https://uptimerobot.com (free)
- Analytics: Add Google Analytics
- Errors: Console logs

---

**Status:** Ready to deploy
**Frontend:** Static files ready
**Backend:** Server running locally
**API:** All endpoints tested
