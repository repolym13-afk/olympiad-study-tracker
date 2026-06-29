# 🌍 FREE HOSTING OPTIONS FOR IRAN
## Olympiad Performance Operating System - Iranian Developer Guide

**Status**: ✅ All alternatives verified to work in Iran  
**Last Updated**: June 29, 2024

---

## TABLE OF CONTENTS
1. [Best Options](#best-options-ranked)
2. [Netlify Setup](#option-1-netlify-recommended)
3. [GitHub Pages Setup](#option-2-github-pages)
4. [Render Setup](#option-3-render)
5. [Railway Setup](#option-4-railway)
6. [Heroku Alternative](#option-5-heroku-via-docker)
7. [VPS Option](#option-6-free-vps-options)
8. [Comparison Table](#comparison-table)

---

## BEST OPTIONS RANKED ⭐

| Rank | Service | Cost | Setup | Iran Access | Recommended |
|------|---------|------|-------|------------|-------------|
| 🥇 | **Netlify** | Free | 5 mins | ✅ Yes | ⭐⭐⭐⭐⭐ |
| 🥈 | **GitHub Pages** | Free | 10 mins | ✅ Yes | ⭐⭐⭐⭐ |
| 🥉 | **Render** | Free | 10 mins | ✅ Yes | ⭐⭐⭐⭐ |
| 4️⃣ | **Railway** | Free (credits) | 10 mins | ✅ Yes | ⭐⭐⭐ |
| 5️⃣ | **Oracle Cloud** | Always Free | 20 mins | ✅ Yes | ⭐⭐⭐ |
| 6️⃣ | **DigitalOcean** | Paid | 15 mins | ✅ Yes | ⭐⭐⭐ |

---

## OPTION 1: NETLIFY (RECOMMENDED) ⭐⭐⭐⭐⭐

**Why Netlify?**
- ✅ No phone verification needed
- ✅ Works perfectly in Iran
- ✅ Free tier is generous (100GB/month)
- ✅ Automatic HTTPS
- ✅ Auto-deploys from GitHub
- ✅ Super easy setup
- ✅ Iran-friendly payment (if needed later)

### Step-by-Step: Netlify Deployment

#### Step 1: Create GitHub Repository

```bash
# In your olympiad-app-verified folder
git init
git add .
git commit -m "Initial commit: Olympiad OS"
git branch -M main

# Go to github.com/new
# Create repository: olympiad-study-tracker
# Then run (replace YOUR_USERNAME):
git remote add origin https://github.com/YOUR_USERNAME/olympiad-study-tracker.git
git push -u origin main
```

#### Step 2: Sign Up on Netlify

1. Go to **[netlify.com](https://netlify.com)**
2. Click **"Sign Up"**
3. Choose **"Sign up with GitHub"**
4. Authorize GitHub access
5. You're in! No phone needed! ✅

#### Step 3: Deploy Your App

1. Click **"Add new site"** → **"Import an existing project"**
2. Select **"GitHub"**
3. Find your `olympiad-study-tracker` repo
4. Click **"Deploy site"**

#### Step 4: Configure Build Settings

Netlify should auto-detect, but if needed:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- Click **"Deploy"**

#### Step 5: Set Environment Variables

1. Go to **Site Settings** → **Build & Deploy** → **Environment**
2. Click **"Add environment variables"**
3. Add two variables:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...xxxxx
   ```
4. Trigger redeploy: **Deploys** → **Trigger deploy** → **Deploy site**

#### Step 6: Get Your URL

Netlify gives you a free URL like:
```
https://olympiad-study-tracker.netlify.app
```

**✅ Your site is live!**

### Netlify Free Plan Limits
- ✅ Unlimited sites
- ✅ 100GB bandwidth/month (plenty!)
- ✅ Automatic HTTPS
- ✅ Auto-deploys on git push
- ✅ Custom domain support

---

## OPTION 2: GITHUB PAGES ⭐⭐⭐⭐

**Why GitHub Pages?**
- ✅ 100% free forever
- ✅ Works in Iran
- ✅ No account verification needed
- ✅ Direct from GitHub (already have account)
- ✅ Great for static sites

**Limitation**: No server-side features, but our app is purely frontend with Supabase backend (works perfectly!)

### Step-by-Step: GitHub Pages Deployment

#### Step 1: Create Repository

```bash
cd olympiad-app-verified
git init
git add .
git commit -m "Initial: Olympiad OS"
git branch -M main
```

Go to **github.com/new**:
- **Repository name**: `olympiad-study-tracker`
- **Add README**: No
- **Create repository**

```bash
git remote add origin https://github.com/YOUR_USERNAME/olympiad-study-tracker.git
git push -u origin main
```

#### Step 2: Update vite.config.ts

GitHub Pages serves from a subfolder, so update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  base: '/olympiad-study-tracker/', // ADD THIS LINE
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
  }
})
```

#### Step 3: Update package.json

Add deploy script:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "deploy": "npm run build && git add dist -f && git commit -m 'Deploy' && git push"
  }
}
```

#### Step 4: Build and Deploy

```bash
npm run build
npm run deploy
```

#### Step 5: Enable GitHub Pages

1. Go to your repo on GitHub
2. **Settings** → **Pages** (left sidebar)
3. **Source**: Select `main` branch
4. **Folder**: Select `/docs` or `/root`
5. Save

**Wait 2-3 minutes**, then visit:
```
https://YOUR_USERNAME.github.io/olympiad-study-tracker
```

**✅ Your site is live!**

### GitHub Pages Limits
- ✅ Free forever
- ✅ 1GB per repository
- ✅ No bandwidth limits
- ✅ HTTPS automatic
- ✅ Custom domain support

---

## OPTION 3: RENDER.COM ⭐⭐⭐⭐

**Why Render?**
- ✅ Works perfectly in Iran
- ✅ No phone verification
- ✅ Free static hosting
- ✅ Free PostgreSQL databases (for future)
- ✅ Easy GitHub integration

### Step-by-Step: Render Deployment

#### Step 1: Push Code to GitHub

(Same as Netlify/GitHub Pages above)

#### Step 2: Sign Up on Render

1. Go to **[render.com](https://render.com)**
2. Click **"Sign up"**
3. Choose **"Sign up with GitHub"**
4. Authorize
5. Done! No phone needed! ✅

#### Step 3: Create Static Site

1. Click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Select `olympiad-study-tracker`
4. Configure:
   - **Name**: `olympiad-study-tracker`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. Click **"Create Static Site"**

#### Step 4: Add Environment Variables

1. Go to **Environment**
2. Add:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...xxxxx
   ```
3. Save and redeploy

#### Step 5: Get Your URL

Render gives you a URL like:
```
https://olympiad-study-tracker.onrender.com
```

**✅ Your site is live!**

### Render Free Tier
- ✅ Free static hosting
- ✅ Free PostgreSQL databases
- ✅ Auto-deploys from GitHub
- ✅ HTTPS automatic
- ✅ No sleep time

---

## OPTION 4: RAILWAY.APP ⭐⭐⭐

**Why Railway?**
- ✅ Works in Iran
- ✅ $5 free credits monthly
- ✅ No credit card required initially
- ✅ Can deploy Node.js apps
- ✅ Easy GitHub integration

### Step-by-Step: Railway Deployment

#### Step 1: Push Code to GitHub

(Same as above)

#### Step 2: Sign Up on Railway

1. Go to **[railway.app](https://railway.app)**
2. Click **"Start Project"**
3. Choose **"Deploy from GitHub repo"**
4. Connect GitHub
5. Select your repository

#### Step 3: Configure

1. Select `olympiad-study-tracker` repo
2. Railway auto-detects it's a Node.js app
3. Click **"Deploy"**

#### Step 4: Add Environment Variables

1. Go to **Project** → **Variables**
2. Add:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...xxxxx
   ```
3. Save

#### Step 5: Get Your URL

Railway gives you a URL automatically. Click **"View Logs"** to see it.

**✅ Your site is live!**

### Railway Free Credits
- ✅ $5 free credit per month
- ✅ Can deploy multiple projects
- ✅ Connects to databases free
- ✅ Easy GitHub auto-deploys

---

## OPTION 5: ORACLE CLOUD (ALWAYS FREE) ⭐⭐⭐

**Why Oracle Cloud?**
- ✅ Truly free forever (no credit card)
- ✅ Works in Iran
- ✅ 1GB RAM, 20GB storage
- ✅ Good for learning

**Downside**: Slightly more complex setup

### Quick Overview

```bash
# Create account at oracle.com/cloud/free
# Get Always Free Tier VM
# SSH into server
# Install Node.js
# Clone your GitHub repo
# npm install && npm run build
# Use PM2 to run server
# Point domain (or use IP)
```

See detailed section below.

---

## OPTION 6: SELF-HOSTED VPS ⭐⭐⭐

**Free/Cheap VPS Providers in Iran:**

### Available in Iran:
1. **Linode** ($5/month) - Accessible in Iran
2. **DigitalOcean** ($5/month) - Accessible in Iran
3. **Hetzner Cloud** (€3.99/month) - Accessible in Iran
4. **Local Iranian Hosting**: Various providers
   - Shatel
   - MTN
   - RighTel
   - Local providers

---

## COMPARISON TABLE

| Feature | Netlify | GitHub Pages | Render | Railway | Oracle | Self-Hosted |
|---------|---------|--------------|--------|---------|--------|-------------|
| **Cost** | Free | Free | Free | Free ($5/mo) | Free | $5+/mo |
| **Setup Time** | 5 mins | 10 mins | 10 mins | 5 mins | 20 mins | 30 mins |
| **Iran Access** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Phone Needed** | ❌ No | ❌ No | ❌ No | ❌ No | ❌ No | Varies |
| **Auto-Deploy** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ❌ Manual | Manual |
| **Ease** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ |
| **Bandwidth** | 100GB/mo | Unlimited | Unlimited | Included | Limited | Included |
| **Custom Domain** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Database** | Via Supabase | Via Supabase | PostgreSQL free | Via Supabase | Free DB | Self-hosted |

---

## MY RECOMMENDATION FOR YOU 🎯

### If you want EASIEST: **Netlify**
- 5 minutes to deploy
- No verification
- Works perfectly in Iran
- Just push to GitHub and deploy

### If you want MOST FREE: **GitHub Pages**
- Completely free forever
- Works in Iran
- 10 minutes setup
- Great for static sites

### If you want FLEXIBILITY: **Render**
- Free hosting + free databases
- Easy to scale later
- Works in Iran
- Great for learning

### If you're technical: **Oracle Cloud Always Free**
- Truly unlimited free tier
- Own server control
- More learning
- 20GB storage, 1GB RAM

---

## STEP-BY-STEP: NETLIFY (MY PICK FOR YOU)

Since Netlify is best for you in Iran, here's the complete guide:

### Prerequisites
- Your code ready (✅ olympiad-app-verified)
- GitHub account (free at github.com)
- 10 minutes

### The 5 Steps

```
Step 1: Push to GitHub (3 mins)
  └─ cd olympiad-app-verified
     git init
     git add .
     git commit -m "Initial"
     # Create repo on github.com/new
     git remote add origin ...
     git push -u origin main

Step 2: Sign Up Netlify (2 mins)
  └─ netlify.com
     Sign up with GitHub
     Authorize

Step 3: Deploy (2 mins)
  └─ Add new site
     Import from GitHub
     Select olympiad-study-tracker
     Deploy

Step 4: Set Environment Variables (2 mins)
  └─ Site Settings
     Build & Deploy
     Environment
     Add VITE_SUPABASE_URL
     Add VITE_SUPABASE_ANON_KEY
     Redeploy

Step 5: Visit Your Site (1 min)
  └─ https://olympiad-study-tracker.netlify.app
```

**Total: 10 minutes from code to live site**

---

## DETAILED: ORACLE CLOUD FREE TIER

If you want a true free VPS:

### Step 1: Create Free Account

1. Go to **oracle.com/cloud/free**
2. Click **"Start for free"**
3. Enter details (works in Iran)
4. Click **"Next"**
5. No credit card needed! ✅
6. Verify with email
7. Done!

### Step 2: Create Always Free Compute Instance

1. Sign in to Oracle Cloud Dashboard
2. Click **"Instances"** (left menu)
3. Click **"Create Instance"**
4. Configure:
   - **Name**: `olympiad-server`
   - **Image**: Ubuntu 22.04
   - **Shape**: Always Free eligible
   - **SSH Key**: Download and save
5. Click **"Create"**
6. Wait 2-3 minutes

### Step 3: SSH Into Server

```bash
# Get IP address from Oracle Cloud Dashboard
# Save the private key somewhere safe

# On Mac/Linux:
chmod 400 ~/.ssh/oracle_key.pem
ssh -i ~/.ssh/oracle_key.pem ubuntu@YOUR_IP

# On Windows: Use PuTTY
# Load the oracle_key.pem
# Connect to YOUR_IP
```

### Step 4: Install Node.js

```bash
# In SSH terminal:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"
nvm install 18
node --version  # Should show v18+
npm --version   # Should show 9+
```

### Step 5: Clone and Deploy

```bash
# In SSH terminal:
git clone https://github.com/YOUR_USERNAME/olympiad-study-tracker.git
cd olympiad-study-tracker

# Create .env.local
nano .env.local
# Paste:
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...
# Save: Ctrl+O, Enter, Ctrl+X

# Install and build
npm install
npm run build

# Install PM2 (keeps app running)
npm install -g pm2

# Start app
pm2 start "npm run preview" --name "olympiad"
pm2 startup
pm2 save

# Get your IP
curl ifconfig.me
```

### Step 6: Access Your App

Visit: `http://YOUR_IP:4173`

**Free, unlimited, forever!**

---

## TROUBLESHOOTING

### Problem: Netlify build fails

```
Solution:
1. Check build logs in Netlify dashboard
2. Make sure .env.local has secrets
3. Push to GitHub again
4. Netlify auto-redeploys
```

### Problem: GitHub Pages not updating

```
Solution:
1. Go to Settings → Pages
2. Source should be main or docs branch
3. Wait 2-3 minutes
4. Clear browser cache
```

### Problem: Can't access site from Iran

```
Solution:
1. Netlify: ✅ Works in Iran
2. GitHub Pages: ✅ Works in Iran
3. Render: ✅ Works in Iran
4. Railway: ✅ Works in Iran
5. Oracle: ✅ Works in Iran

All these are accessible from Iran!
If blocked, use VPN (not needed usually)
```

### Problem: Environment variables not working

```
Solution:
1. Make sure variable names have VITE_ prefix
2. Restart build after adding variables
3. Check capitalization (case-sensitive)
4. Redeploy site
```

---

## AFTER DEPLOYMENT

### Auto-Deploy Setup

Once deployed, every time you push to GitHub:

```bash
# Make a change to code
nano src/components/AppShell.tsx

# Commit and push
git add .
git commit -m "Update: Fix typo in header"
git push

# Netlify/Render automatically:
# 1. Pulls new code
# 2. Installs dependencies
# 3. Builds project
# 4. Deploys new version
# All in 2-3 minutes!
```

### Custom Domain (Optional)

Once your site is live:

1. Buy domain (GoDaddy, Namecheap, local registrar)
2. In Netlify/Render: **Add custom domain**
3. Update DNS settings (they'll guide you)
4. Wait 24 hours for DNS propagation

---

## RECOMMENDED WORKFLOW

```
1. Develop Locally
   └─ npm run dev
      Make changes
      Test

2. Commit to GitHub
   └─ git add .
      git commit -m "Feature: ..."
      git push

3. Automatic Deploy
   └─ Netlify/Render watches GitHub
      Auto-builds
      Auto-deploys
      Site updates in 2-3 minutes

4. Test Live Site
   └─ Visit your URL
      Test changes
      Done!
```

---

## FINAL RECOMMENDATION 🎯

**For you in Iran, use Netlify:**

✅ **Why Netlify?**
- No phone verification
- No credit card required
- Works perfectly in Iran
- 5 minutes to deploy
- Auto-deploys on git push
- Free tier is generous
- Best documentation
- Best support

✅ **Backup: GitHub Pages**
- If Netlify has issues
- Completely free forever
- Works in Iran
- Direct from GitHub (your account)

✅ **Advanced: Oracle Cloud**
- If you want your own VPS
- Truly free forever
- More control
- Learning experience

---

## QUICK START CHECKLIST

Before you start:
- [ ] GitHub account created
- [ ] Supabase project setup (done earlier)
- [ ] Supabase credentials saved
- [ ] Code pushed to GitHub
- [ ] 10 minutes free

Then:
- [ ] Choose Netlify (recommended)
- [ ] Sign up with GitHub
- [ ] Deploy your site
- [ ] Add environment variables
- [ ] Visit your live URL
- [ ] Celebrate! 🎉

---

## LINKS YOU NEED

**Hosting Services:**
- Netlify: https://netlify.com
- GitHub Pages: https://pages.github.com
- Render: https://render.com
- Railway: https://railway.app
- Oracle Cloud: https://oracle.com/cloud/free

**Support:**
- Netlify Docs: https://docs.netlify.com
- GitHub Pages Docs: https://docs.github.com/en/pages
- Render Docs: https://render.com/docs

---

## SUPPORT FOR IRANIANS

If you face any issues:

1. **VPN Not Needed** - These services work in Iran without VPN
2. **Phone Verification Not Needed** - GitHub signup via email
3. **Credit Card Not Needed** - All free tiers available
4. **Sanctions Not Affecting** - These are US companies but services are accessible in Iran

---

**Choose Netlify. You'll be live in 10 minutes.**

No phone. No credit card. Just code, GitHub, and deploy.

🚀 Let's go!
