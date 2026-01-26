# 🚀 How to Run the Zerodha Clone Project Locally

## Prerequisites

Before running the project, ensure you have:
- ✅ **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- ✅ **MongoDB Atlas** account with database credentials
- ✅ **Git** (optional, for cloning)

---

## ⚡ Quick Start (3 Steps)

### Step 1: Install Backend Dependencies & Start Server

Open **Terminal/PowerShell #1**:

```powershell
# Navigate to backend folder
cd d:\Studies\PROJECT\zerodha-clone\zerodha-clone\backend

# Install dependencies (first time only)
npm install

# Start backend server
npm start
```

**Expected Output:**
```
App started on port 3002
DB connected successfully!
```

✅ Backend is now running at: `http://localhost:3002`

---

### Step 2: Install Frontend Dependencies & Start App

Open **Terminal/PowerShell #2** (new window):

```powershell
# Navigate to frontend folder
cd d:\Studies\PROJECT\zerodha-clone\zerodha-clone\frontend

# Install dependencies (first time only)
npm install

# Start frontend app
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view frontend in the browser.
  Local:            http://localhost:3000
```

✅ Frontend is now running at: `http://localhost:3000`

---

### Step 3: Initialize Database (First Time Only)

Open your browser and visit these URLs **once** to populate the database:

1. **Add Watchlist Data**: `http://localhost:3002/addWatchlist`
2. **Add Holdings Data**: `http://localhost:3002/addHoldings`
3. **Add Positions Data**: `http://localhost:3002/addPositions`

You should see **"Done!"** for each.

---

## 🌐 Access Your Application

Once both servers are running:

| Page | URL |
|------|-----|
| **Landing Page** | [http://localhost:3000](http://localhost:3000) |
| **About Page** | [http://localhost:3000/about](http://localhost:3000/about) |
| **Products** | [http://localhost:3000/product](http://localhost:3000/product) |
| **Pricing** | [http://localhost:3000/pricing](http://localhost:3000/pricing) |
| **Support** | [http://localhost:3000/support](http://localhost:3000/support) |
| **Kite Dashboard** | [http://localhost:3000/kite](http://localhost:3000/kite) |
| **Holdings** | [http://localhost:3000/kite/holdings](http://localhost:3000/kite/holdings) |
| **Positions** | [http://localhost:3000/kite/positions](http://localhost:3000/kite/positions) |
| **Orders** | [http://localhost:3000/kite/orders](http://localhost:3000/kite/orders) |

---

## 🔧 Configuration Files

### Backend Environment Variables

Create/edit `backend/.env`:

```env
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/database
PORT=3002
```

**Important:** Replace with your actual MongoDB Atlas credentials.

### Frontend Configuration

The frontend automatically uses:
- **Development**: `http://localhost:3002` (backend)
- **Production**: Environment variable `REACT_APP_API_URL`

---

## 🛑 Stopping the Servers

To stop the servers, press **`Ctrl + C`** in each terminal window.

---

## 🔄 Restarting

If you close the terminals, simply repeat Steps 1 & 2:

```powershell
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

---

## ❌ Troubleshooting

### Issue: "Port already in use" (EADDRINUSE)

**Solution:** Kill the process using the port:

```powershell
# Find process on port 3002 (backend)
netstat -ano | findstr :3002

# Kill it (replace PID with actual number)
taskkill /F /PID <PID>

# Find process on port 3000 (frontend)
netstat -ano | findstr :3000

# Kill it
taskkill /F /PID <PID>
```

### Issue: "MongoDB connection error"

**Solution:** 
1. Check your `.env` file in backend folder
2. Verify MongoDB Atlas allows connections from your IP
3. Ensure password is URL-encoded (@ → %40)

### Issue: "Module not found"

**Solution:** Install dependencies:

```powershell
# In backend folder
npm install

# In frontend folder
npm install
```

### Issue: Charts/Watchlist not loading

**Solution:** Visit the data initialization URLs (Step 3 above)

### Issue: "axios is not defined"

**Solution:** Make sure axios is installed:

```powershell
cd frontend
npm install axios
```

---

## 📦 Project Structure

```
zerodha-clone/
├── backend/              ← Start this FIRST (Port 3002)
│   ├── model/
│   ├── schemas/
│   ├── .env             ← Your MongoDB credentials
│   ├── index.js
│   └── package.json
│
├── frontend/            ← Start this SECOND (Port 3000)
│   ├── src/
│   │   ├── landing_page/  (Marketing pages)
│   │   ├── dashboard/     (Kite trading interface)
│   │   └── config.js      (API configuration)
│   └── package.json
│
└── dashboard/           ← NOT USED (integrated into frontend)
```

---

## 🧪 Running Tests

To run unit tests:

```powershell
cd frontend
npm test
```

Press **`a`** to run all tests.

---

## 📝 Development Workflow

1. **Start Backend** (Terminal 1): `cd backend && npm start`
2. **Start Frontend** (Terminal 2): `cd frontend && npm start`
3. **Make Changes** to code files
4. **Frontend Auto-Reloads** (React Hot Reload)
5. **Backend Restarts** automatically (nodemon)

---

## 🎯 Common Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm start` | Start development server |
| `npm test` | Run tests |
| `npm run build` | Create production build |

---

## 📱 Development Tips

1. **Keep both terminals open** while developing
2. **Check browser console** (F12) for errors
3. **Backend must run first** before frontend
4. **Initialize data** only once (Step 3)
5. **Clear browser cache** if you see old data

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] MongoDB Atlas credentials added to `.env`
- [ ] Backend running on port 3002
- [ ] Frontend running on port 3000
- [ ] Database initialized with sample data
- [ ] Application opens in browser
- [ ] Can navigate between pages
- [ ] Kite dashboard loads correctly

---

## 🆘 Still Having Issues?

1. **Check both servers are running** (green output in terminals)
2. **Verify MongoDB connection** (should see "DB connected successfully!")
3. **Clear browser cache** (Ctrl + Shift + Delete)
4. **Check browser console** for JavaScript errors (F12)
5. **Restart both servers** (Ctrl + C, then `npm start` again)

---

## 🎉 You're All Set!

Your application is now running locally. Happy coding! 🚀

For deployment to production, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
