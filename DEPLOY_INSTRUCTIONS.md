# 🚀 Deploy Cortex Dashboard to GitHub Pages

## Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `cortex-dashboard`
3. Description: "Cortex Dashboard - AI-powered trading and automation dashboard"
4. Make it **Public**
5. Click **Create repository**

## Step 2: Push Your Code

Open terminal in the cortex-dashboard folder and run:

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/cortex-dashboard.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

## Step 3: Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under "Source", select **Deploy from a branch**
5. Select branch: **main**
6. Select folder: **/(root)**
7. Click **Save**

## Step 4: Access Your Dashboard

After 1-2 minutes, your dashboard will be live at:

```
https://YOUR_USERNAME.github.io/cortex-dashboard
```

## What's Included

✅ Beautiful dark UI with neon accents
✅ Live SOL price widget
✅ Portfolio tracking
✅ 5 AI agent status indicators
✅ Task management
✅ Alert system
✅ Quick action buttons
✅ AI chat interface
✅ Dynamic widget builder
✅ Trading integration
✅ Twitter automation panel

## Features That Work Offline

- All UI components
- Static widgets
- AI chat interface (with mock responses)
- Task management
- Alert display

## Features That Need Backend (when deployed)

- Real-time SOL price (uses CoinGecko API)
- Trading data (needs server running)
- Twitter generation (needs server running)
- WebSocket updates (needs server running)

## To Enable Full Backend

Deploy the server to a free service:

### Option A: Glitch (Recommended)
1. Go to https://glitch.com
2. Create new project
3. Import from GitHub
4. Your API will be at: `https://your-project.glitch.me`

### Option B: Render
1. Go to https://render.com
2. Create Web Service
3. Connect GitHub repo
4. Free tier available

### Option C: Railway
1. Go to https://railway.app
2. Deploy from GitHub
3. Free tier available

Then update the API URL in `app/dashboard.js`:

```javascript
const API_URL = 'https://your-project.glitch.me';
```

## Need Help?

If you get stuck:
1. Check GitHub Pages status: https://github.com/YOUR_USERNAME/cortex-dashboard/settings/pages
2. Make sure `.nojekyll` file exists (prevents Jekyll processing)
3. Verify `index.html` is at root level

---

**Your dashboard files are ready!** 
Just follow the 3 steps above and you'll have a live URL in 2 minutes.

**Cost:** $0 forever
**Hosting:** GitHub Pages (free)
**Custom domain:** Available (optional)
