# How to Run the Dashboard with a Local Server

## Why You Need a Local Server

The dashboard makes API calls to Oracle Fusion Cloud. When you open `index.html` directly (using `file://` protocol), browsers block these calls due to security restrictions (CORS policy).

**Solution**: Run a simple local web server.

## 🚀 Quick Start (3 Methods)

### Method 1: Using Python (Recommended)

**If you have Python installed:**

1. Open Command Prompt (cmd)
2. Navigate to the dashboard folder:
   ```cmd
   cd C:\Users\004A13744\Desktop\oracle-fusion-ppm-dashboard
   ```
3. Run the server:
   ```cmd
   python -m http.server 8000
   ```
4. Open browser and go to: **http://localhost:8000**

**OR simply double-click:** `start-server.bat`

---

### Method 2: Using Node.js

**If you have Node.js installed:**

1. Install http-server globally (one-time):
   ```cmd
   npm install -g http-server
   ```
2. Navigate to dashboard folder:
   ```cmd
   cd C:\Users\004A13744\Desktop\oracle-fusion-ppm-dashboard
   ```
3. Run the server:
   ```cmd
   http-server -p 8000
   ```
4. Open browser and go to: **http://localhost:8000**

---

### Method 3: Using VS Code Live Server Extension

**If you use VS Code:**

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Dashboard opens automatically in browser

---

## ✅ Verify It's Working

Once the server is running:

1. Browser should open at `http://localhost:8000` (not `file://`)
2. Enter your Oracle credentials
3. Search for a project
4. Press F12 → Console tab
5. You should see console logs without security errors

---

## 🔍 Debugging Cost Issue

Once running on local server:

1. Open browser console (F12 → Console)
2. Search for a project
3. Look for these console messages:
   ```
   Budget API response: {...}
   Budget items: [...]
   Current budget object: {...}
   Total Cost: X Currency: Y
   ```
4. Check what value appears for "Total Cost"
5. If it's 0, look at "Current budget object" to see available field names

---

## 🛑 Stop the Server

Press **Ctrl+C** in the command prompt window where the server is running.

---

## 📝 Common Issues

### Issue: "python is not recognized"
**Solution**: Python is not installed. Use Method 2 (Node.js) or Method 3 (VS Code)

### Issue: "Port 8000 is already in use"
**Solution**: Use a different port:
```cmd
python -m http.server 8080
```
Then open: http://localhost:8080

### Issue: Still seeing CORS errors
**Solution**: Make sure you're accessing via `http://localhost:8000` not `file://`

---

## 🎯 Next Steps

After running on local server, if cost is still showing zero:

1. Check console for "Current budget object:"
2. Share the field names you see
3. I'll update the code to use the correct field names from your Oracle instance

---

**Need Help?** Check the main [README.md](README.md) for more information.