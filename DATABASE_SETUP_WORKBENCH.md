# 🔧 SETUP DATABASE - USING MYSQL WORKBENCH

Since you have MySQL Workbench installed, this is the easiest way:

## Step 1: Open MySQL Workbench

1. Search for "MySQL Workbench" in Windows and open it
2. Click on your local MySQL connection (or create one if needed)
3. Enter password when prompted

## Step 2: Copy SQL Script

Open this file in a text editor:
```
backend/src/config/database.sql
```

Select ALL the content (Ctrl+A) and copy it.

## Step 3: Paste into MySQL Workbench

1. In MySQL Workbench, open a **New Query Tab**
2. Paste the entire SQL script
3. Click the **Execute** button (or press Ctrl+Enter)

## Step 4: Wait for Completion

You should see:
```
✅ All tables created successfully
✅ Sample data inserted
```

## Step 5: Update .env File

Open `backend/.env` and update:
```
DB_PASSWORD=your_mysql_password
```

If you didn't set a password during MySQL installation, leave it blank.

## Step 6: Restart Backend

In VS Code terminal:
```bash
npm run dev
```

You should see:
```
✅ MySQL Database Connected Successfully
```

---

## Alternative: Command Prompt Method

If you prefer using command line:

1. Open **Command Prompt** (not PowerShell)
2. Run this command:

```cmd
"C:\Program Files\MySQL\MySQL Workbench 8.0 CE\mysql.exe" -u root -p < "C:\Users\Shray Gupta\smart-campus-connect\backend\src\config\database.sql"
```

3. Enter your MySQL password when prompted

---

## Easiest: Use MySQL Workbench GUI

This is the recommended method - it's visual and easier to debug.

Good luck! 🚀
