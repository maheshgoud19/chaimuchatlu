# ChaiMuchatlu (చాయ్ ముచ్చట్లు)

A fully working production-ready full-stack vintage Telugu storytelling platform inspired by 90s Andhra/Telangana chai shops, old Telugu magazines, and retro aesthetics.

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, React Router DOM
- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose, JWT Auth

## Features
- Complete Authentication (Login, Register)
- Create, Read, Update, Delete Stories
- Commenting system
- User profiles with followers/following
- Search and filter stories by category
- Vintage 90s Telugu typography and styling

## Installation

### Frontend (Client)
1. `cd client`
2. `npm install`
3. Create `.env` from `.env.example`
4. `npm run dev`

### Backend (Server)
1. `cd server`
2. `npm install`
3. Create `.env` from `.env.example`
4. `npm run server`

## Deployment

**Frontend on Vercel:**
1. Connect GitHub to Vercel
2. Select the `client` folder as the Root Directory
3. Vercel will automatically detect Vite.

**Backend on Render/Railway:**
1. Connect GitHub to Render
2. Select the `server` folder as the Root Directory
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables (MONGO_URI, JWT_SECRET, PORT)
