# Supabase Quick Start (5 Minutes)

## 1. Sign Up
- Go to https://supabase.com
- Click "Start your project"
- Sign up with email/GitHub

## 2. Create Project
- Click "New Project"
- Name: `smart-campus-connect`
- Set a database password
- Wait 1-2 minutes for setup

## 3. Get Keys
Go to **Settings** → **API** and copy:
```
SUPABASE_URL = https://xxxxx.supabase.co
SUPABASE_ANON_KEY = eyJhbG...
```

## 4. Update `.env`
Edit `backend/.env`:
```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbG...
```

## 5. Create Database
- Go to **SQL Editor** in Supabase
- Click **"New Query"**
- Open `backend/src/config/database.sql`
- Copy all content
- Paste into SQL Editor
- Click **"Run"**

## 6. Start Server
```bash
cd backend
npm run dev
```

Expected output:
```
✅ Supabase Database Connected Successfully
Smart Campus Connect Backend Running on port 5000
```

## 7. Test
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student1@dronacharya.edu","password":"password123"}'
```

Done! 🎉
