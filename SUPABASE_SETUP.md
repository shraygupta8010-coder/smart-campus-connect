# Supabase Setup Guide for Smart Campus Connect

This guide walks you through setting up your backend with Supabase instead of local MySQL.

## Why Supabase?

- ✅ **No Local Setup**: No need to install/configure MySQL locally
- ✅ **PostgreSQL**: Industry-standard relational database
- ✅ **Real-time Features**: Built-in real-time subscriptions
- ✅ **Authentication**: Built-in auth system (optional)
- ✅ **Free Tier**: Generous free tier for development
- ✅ **Automatic Backups**: Managed by Supabase
- ✅ **Easy Deployment**: Works great with Render, Railway, Vercel

---

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up (free)
2. Click **"New Project"**
3. Fill in the form:
   - **Name**: `smart-campus-connect`
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Free
4. Click **"Create new project"**
5. Wait 1-2 minutes for project initialization

---

## Step 2: Get Your Credentials

1. In Supabase dashboard, go to **Settings** → **Database**
2. You'll see the connection string. Copy these values:
   - **Project URL** (under API settings)
   - **Anon Key** (public, safe to use in frontend)
   - **Service Role Key** (secret, keep safe!)

Or go to **Settings** → **API** to find:
- `SUPABASE_URL`: Your project URL
- `SUPABASE_ANON_KEY`: The anon/public key

---

## Step 3: Update .env File

Edit `backend/.env`:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary Configuration (Optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Replace the values with your actual Supabase credentials.

---

## Step 4: Create Database Tables

1. Go to Supabase dashboard → **SQL Editor**
2. Click **"New Query"**
3. Open `backend/src/config/database.sql` in a text editor
4. Copy **ALL** the SQL content
5. Paste it into the Supabase SQL Editor
6. Click **"Run"** (or press Ctrl+Enter)
7. Wait for completion ✅

You should see the tables created in the **Table Editor** tab.

---

## Step 5: Install Dependencies

```bash
cd backend
npm install
```

This installs the Supabase client library (`@supabase/supabase-js`).

---

## Step 6: Start the Server

```bash
npm run dev
```

You should see:
```
✅ Supabase Database Connected Successfully
Smart Campus Connect Backend Running on port 5000
```

---

## Step 7: Test an API Endpoint

Try logging in:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student1@dronacharya.edu",
    "password": "password123"
  }'
```

You should get a JWT token in response.

---

## Troubleshooting

**"Connection refused" error?**
- Check SUPABASE_URL and keys in .env
- Make sure they're copied exactly (no extra spaces)
- Restart the server with `npm run dev`

**"Table does not exist" error?**
- Make sure you ran all SQL queries in Supabase SQL Editor
- Check the Tables tab to see what tables exist
- Run the database.sql script again

**"Invalid API key" error?**
- Verify you're using ANON_KEY (not SERVICE_ROLE_KEY) in .env
- Regenerate keys in Supabase Settings if needed

---

## What's Different from MySQL?

| Feature | MySQL | Supabase/PostgreSQL |
|---------|-------|-------------------|
| Auto-increment | `AUTO_INCREMENT` | `BIGSERIAL` |
| Check constraint | `ENUM` | `VARCHAR CHECK` |
| Data types | `INT` | `BIGINT` |
| Timestamps | `ON UPDATE` | Manual or trigger |

The schema has been converted to PostgreSQL syntax automatically.

---

## Next Steps

1. ✅ Database is ready
2. Run: `npm run dev`
3. Test APIs using [API_TESTING.md](../API_TESTING.md)
4. Deploy to Render or Railway

---

## Useful Supabase Features

**View Data**: 
- Go to **Table Editor** → Select a table → Browse rows

**Run Queries**:
- Go to **SQL Editor** → Write custom queries

**Real-time Subscriptions** (advanced):
- Supabase supports real-time updates via WebSockets
- Example for notifications: Listen to `notifications` table changes

**Authentication** (optional):
- Supabase has built-in Auth, but we're using JWT in this project

---

Need help? Check the [Supabase docs](https://supabase.com/docs).
