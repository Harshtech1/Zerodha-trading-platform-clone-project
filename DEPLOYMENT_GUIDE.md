# 🚀 Deployment Guide - Zerodha Clone

Complete step-by-step guide to deploy your application to GitHub and Netlify.

## 📋 Prerequisites

Before you begin, ensure you have:
- ✅ Git installed on your machine
- ✅ GitHub account created
- ✅ Netlify account (free tier is sufficient)
- ✅ MongoDB Atlas account with your database set up

---

## Part 1: Push to GitHub

### Step 1: Initialize Git Repository (if not already done)

```powershell
cd d:\Studies\PROJECT\zerodha-clone\zerodha-clone
git init
```

### Step 2: Create .gitignore file
The `.gitignore` file has already been created for you. It excludes:
- `node_modules/`
- `.env` files
- Build directories
- IDE files

### Step 3: Add All Files to Git

```powershell
git add .
git status
```

**Check the output** - Make sure `.env` files are NOT listed (they should be ignored).

### Step 4: Commit Your Changes

```powershell
git commit -m "Initial commit: Zerodha clone with integrated dashboard"
```

### Step 5: Create a New Repository on GitHub

1. Go to [https://github.com](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Name it: `zerodha-clone` (or your preferred name)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Step 6: Link Local Repository to GitHub

Copy the commands from GitHub (they look like this):

```powershell
git remote add origin https://github.com/YOUR-USERNAME/zerodha-clone.git
git branch -M main
git push -u origin main
```

**Replace** `YOUR-USERNAME` with your actual GitHub username.

### Step 7: Verify Upload

Go to your GitHub repository page and verify all files are uploaded.

---

## Part 2: Deploy Backend to Render (Free Hosting)

### Why Separate Backend?
Netlify is for static sites (React). Your backend (Express/MongoDB) needs a Node.js server.

### Step 1: Sign up for Render

1. Go to [https://render.com](https://render.com)
2. Sign up with your GitHub account

### Step 2: Create New Web Service

1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `zerodha-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

### Step 3: Add Environment Variables

In Render dashboard, add:

| Key | Value |
|-----|-------|
| `MONGO_URL` | Your MongoDB Atlas connection string |
| `PORT` | `3002` |

**Important:** URL encode your MongoDB password if it contains special characters:
- `@` → `%40`
- `#` → `%23`
- `%` → `%25`

### Step 4: Deploy

Click **"Create Web Service"**. Wait 5-10 minutes for deployment.

### Step 5: Note Your Backend URL

Once deployed, copy the URL (e.g., `https://zerodha-backend.onrender.com`)

---

## Part 3: Deploy Frontend to Netlify

### Step 1: Sign up for Netlify

1. Go to [https://netlify.com](https://netlify.com)
2. Sign up with your GitHub account

### Step 2: Create New Site

1. Click **"Add new site"** → **"Import an existing project"**
2. Select **"Deploy with GitHub"**
3. Authorize Netlify to access your repositories
4. Select your `zerodha-clone` repository

### Step 3: Configure Build Settings

| Setting | Value |
|---------|-------|
| **Base directory** | `frontend` |
| **Build command** | `npm install && npm run build` |
| **Publish directory** | `frontend/build` |

### Step 4: Add Environment Variables

Click **"Advanced build settings"** → **"New variable"**

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | Your Render backend URL (e.g., `https://zerodha-backend.onrender.com`) |

### Step 5: Deploy

Click **"Deploy site"**. Wait 3-5 minutes.

### Step 6: Update Site Name (Optional)

1. Go to **Site settings** → **General** → **Site details**
2. Click **"Change site name"**
3. Choose a custom subdomain (e.g., `zerodha-clone-yourname.netlify.app`)

---

## Part 4: Initialize Backend Data

After deployment, you need to populate the database:

### Visit These URLs (One Time Only):

1. **Add Watchlist**: `https://your-backend-url.onrender.com/addWatchlist`
2. **Add Holdings**: `https://your-backend-url.onrender.com/addHoldings`
3. **Add Positions**: `https://your-backend-url.onrender.com/addPositions`

You should see **"Done!"** message for each.

---

## Part 5: Test Your Application

### Frontend URLs to Test:
1. **Landing Page**: `https://your-site-name.netlify.app/`
2. **About Page**: `https://your-site-name.netlify.app/about`
3. **Kite Dashboard**: `https://your-site-name.netlify.app/kite`
4. **Holdings**: `https://your-site-name.netlify.app/kite/holdings`

### Backend URLs to Test:
1. **Get Watchlist**: `https://your-backend-url.onrender.com/allWatchlist`
2. **Get Holdings**: `https://your-backend-url.onrender.com/allHoldings`

---

## 🔧 Troubleshooting

### Issue: "Cannot read properties of undefined"
**Solution**: Make sure `REACT_APP_API_URL` is set in Netlify environment variables.

### Issue: Backend shows CORS error
**Solution**: Backend already has CORS enabled. If issues persist, add your Netlify domain to CORS whitelist in `backend/index.js`:

```javascript
app.use(cors({
  origin: 'https://your-site-name.netlify.app'
}));
```

### Issue: "Failed to fetch" on production
**Solution**: 
1. Check backend is running on Render
2. Verify `REACT_APP_API_URL` is correct
3. Make sure MongoDB Atlas allows connections from anywhere (0.0.0.0/0)

### Issue: Render backend sleeps (free tier)
**Solution**: Free tier sleeps after 15 minutes of inactivity. First request takes 30-60 seconds to wake up. Consider:
- Upgrading to paid tier ($7/month)
- Using a service like UptimeRobot to ping your backend every 10 minutes

---

## 🔄 Making Updates

### Update Frontend:
```powershell
cd frontend
# Make your changes
git add .
git commit -m "Update frontend"
git push
```
Netlify will automatically redeploy.

### Update Backend:
```powershell
cd backend
# Make your changes
git add .
git commit -m "Update backend"
git push
```
Render will automatically redeploy.

---

## 📊 Monitoring

### Netlify:
- **Dashboard**: View build logs, deploy status
- **Functions**: Monitor serverless function calls
- **Analytics**: Track visitor statistics (paid feature)

### Render:
- **Logs**: View backend server logs in real-time
- **Metrics**: Monitor CPU, memory usage
- **Health**: Check if service is running

---

## 💰 Costs

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Netlify** | ✅ Yes | 100GB bandwidth/month, 300 build minutes |
| **Render** | ✅ Yes | 750 hours/month, sleeps after inactivity |
| **MongoDB Atlas** | ✅ Yes | 512MB storage, shared CPU |

**Total Cost: $0/month** for hobby projects!

---

## 🎉 Success!

Your application is now:
- ✅ Version controlled on GitHub
- ✅ Deployed on Netlify (frontend)
- ✅ Backend running on Render
- ✅ Accessible from anywhere in the world
- ✅ Automatically deploys on git push

**Share your live URL:**
`https://your-site-name.netlify.app`

---

## 📚 Additional Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

## 🆘 Need Help?

If you encounter issues:
1. Check the build logs in Netlify/Render
2. Review environment variables
3. Verify MongoDB connection string
4. Check browser console for errors (F12)

Good luck with your deployment! 🚀
