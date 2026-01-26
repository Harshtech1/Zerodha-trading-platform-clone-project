# Zerodha Clone - Full Stack Trading Platform

A full-featured stock trading platform clone built with the MERN stack, featuring a landing page and integrated Kite trading dashboard.

## 🚀 Live Demo
- **Frontend**: [Your Netlify URL]
- **Backend API**: [Your Backend URL]

## 📋 Features

### Landing Page
- Modern responsive design with Bootstrap
- Interactive animations using Animate.css
- Pages: Home, About, Products, Pricing, Support
- Live market watch section with real-time stock data

### Kite Trading Dashboard
- Real-time watchlist with stock prices
- Interactive pie and donut charts
- Holdings and positions management
- Order placement interface
- Portfolio summary with P&L tracking

### Backend API
- RESTful API built with Express.js
- MongoDB database integration
- CORS enabled for cross-origin requests
- Endpoints for holdings, positions, orders, and watchlist

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Bootstrap 5
- Animate.css
- Chart.js & react-chartjs-2
- Material-UI
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- dotenv

## 📦 Project Structure

```
zerodha-clone/
├── frontend/              # React frontend (landing page + dashboard)
│   ├── public/
│   ├── src/
│   │   ├── landing_page/  # Marketing pages
│   │   ├── dashboard/     # Kite trading interface
│   │   └── index.js
│   └── package.json
│
├── backend/               # Express API server
│   ├── model/            # Mongoose models
│   ├── schemas/          # Database schemas
│   ├── index.js          # Server entry point
│   └── package.json
│
└── README.md
```

## 🚀 Local Development

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
# Create .env file with your MongoDB credentials
echo "MONGO_URL=your_mongodb_connection_string" > .env
echo "PORT=3002" >> .env
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The application will open at `http://localhost:3000`
- Landing page: `http://localhost:3000`
- Trading dashboard: `http://localhost:3000/kite`

## 🌐 Deployment

### Frontend (Netlify)
1. Push code to GitHub
2. Connect repository to Netlify
3. Build settings:
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/build`
4. Add environment variables in Netlify dashboard

### Backend (Render/Heroku)
1. Deploy backend separately to Render or Heroku
2. Set environment variables (MONGO_URL, PORT)
3. Update frontend API endpoint to production backend URL

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/database
PORT=3002
```

### Frontend (Netlify Environment Variables)
```
REACT_APP_API_URL=https://your-backend-url.com
```

## 🧪 Testing
```bash
cd frontend
npm test
```

## 📄 License
This is an educational project. Not affiliated with Zerodha.

## 👨‍💻 Author
Your Name

## 🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first.
