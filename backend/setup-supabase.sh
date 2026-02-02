#!/bin/bash
# Supabase Configuration Setup
# Run this script to configure your Supabase connection

echo "╔════════════════════════════════════════════════════════╗"
echo "║  Smart Campus Connect - Supabase Setup                 ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""
echo "Before running this script, you need to:"
echo "1. Go to https://supabase.com and sign up (FREE)"
echo "2. Create a new project"
echo "3. Get your credentials from Settings → API"
echo ""
echo "Your project will look like:"
echo "  Project URL: https://xxxxxxxxxxxxx.supabase.co"
echo "  Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
echo ""

# Read credentials from user
read -p "Enter your Supabase Project URL: " SUPABASE_URL
read -p "Enter your Supabase Anon Key: " SUPABASE_ANON_KEY
read -p "Enter your Service Role Key (optional, press enter to skip): " SUPABASE_SERVICE_ROLE_KEY

# Update .env file
cat > .env << EOF
# Supabase Configuration
SUPABASE_URL=$SUPABASE_URL
SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SUPABASE_SERVICE_ROLE_KEY

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production_12345
JWT_EXPIRE=7d

# Cloudinary Configuration (Optional for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
EOF

echo ""
echo "✅ .env file updated successfully!"
echo ""
echo "Next steps:"
echo "1. Go to Supabase SQL Editor"
echo "2. Create a new query and paste the contents of src/config/database.sql"
echo "3. Run the SQL script to create tables"
echo "4. Then run: npm run dev"
