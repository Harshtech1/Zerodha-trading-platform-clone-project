# ⚡ Quick Start Guide

## 🚀 Deploy to GitHub & Netlify in 10 Minutes

### Step 1: Push to GitHub (2 minutes)
```powershell
cd d:\Studies\PROJECT\zerodha-clone\zerodha-clone
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR-USERNAME/zerodha-clone.git
git push -u origin main
```

### Step 2: Deploy Backend to Render (3 minutes)
1. Go to [render.com](https://render.com) → Sign up with GitHub
2. New Web Service → Select your repo
3. Settings:
   - Root: `backend`
   - Build: `npm install`
   - Start: `npm start`
4. Add env vars:
   - `MONGO_URL` = your MongoDB connection string
   - `PORT` = `3002`
5. Deploy!

### Step 3: Deploy Frontend to Netlify (3 minutes)
1. Go to [netlify.com](https://netlify.com) → Sign up with GitHub
2. New site → Import from GitHub
3. Settings:
   - Base: `frontend`
   - Build: `npm install && npm run build`
   - Publish: `frontend/build`
4. Add env var:
   - `REACT_APP_API_URL` = your Render backend URL
5. Deploy!

### Step 4: Initialize Data (2 minutes)
Visit these URLs once:
- `https://your-backend.onrender.com/addWatchlist`
- `https://your-backend.onrender.com/addHoldings`
- `https://your-backend.onrender.com/addPositions`

### ✅ Done!
Your app is live at: `https://your-site.netlify.app`

---

## 📁 Project Structure (What You're Deploying)

```
zerodha-clone/
├── frontend/          → Deploys to Netlify
│   ├── src/
│   │   ├── landing_page/   (Home, About, etc.)
│   │   └── dashboard/      (Kite trading)
│   └── public/
│
├── backend/           → Deploys to Render
│   ├── model/
│   ├── schemas/
│   └── index.js
│
└── dashboard/         → NOT DEPLOYED (integrated into frontend)
```

---

## 🔑 Environment Variables You Need

### Backend (.env) - Local Development Only
```
MONGO_URL=mongodb+srv://user:pass@cluster.mongodb.net/db
PORT=3002
```

### Render (Backend) - Production
```
MONGO_URL = <your MongoDB string>
PORT = 3002
```

### Netlify (Frontend) - Production
```
REACT_APP_API_URL = https://your-backend.onrender.com
```

---

## 🧪 Testing Checklist

After deployment, test these URLs:

### Frontend:
- ✅ Landing: `https://your-site.netlify.app/`
- ✅ Kite: `https://your-site.netlify.app/kite`
- ✅ Holdings: `https://your-site.netlify.app/kite/holdings`

### Backend:
- ✅ API: `https://your-backend.onrender.com/allWatchlist`

---

## 🆘 Common Issues & Quick Fixes

| Issue | Fix |
|-------|-----|
| Build failed on Netlify | Check `REACT_APP_API_URL` is set |
| CORS error | Backend already handles this - check backend is running |
| "Cannot fetch" | Verify `REACT_APP_API_URL` matches your Render URL |
| Charts not loading | Run the `/addWatchlist` endpoint first |

---

## 📱 Share Your App

Once deployed:
1. Copy your Netlify URL
2. Test all features work
3. Share with friends!

**Note:** First load may be slow (Render free tier). Subsequent loads are fast!

---

For detailed troubleshooting, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
