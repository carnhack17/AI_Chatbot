# 📦 Installation Guide - Detailed Version

Complete step-by-step installation with explanations.

## 🎯 What You're Installing

- **Electron** - Desktop app framework
- **Claude SDK** - AI integration
- **Node.js packages** - Dependencies

## 📋 System Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| **Node.js** | v14 | v18+ |
| **RAM** | 2GB | 4GB+ |
| **Disk Space** | 500MB | 1GB+ |
| **OS** | Windows/macOS/Linux | Any |

## ✅ Pre-Installation Checklist

### 1. Check Node.js Installation

```bash
node --version
npm --version
```

**Should show:**
```
v18.0.0
9.0.0
```

**Don't have Node.js?**
- Download from https://nodejs.org/
- Install using installer (recommended)
- Restart terminal after installation
- Run `node --version` again

### 2. Get Claude API Key

Go to https://console.anthropic.com/account/keys and:
1. Sign up or log in
2. Click "Create New Key"
3. Copy the key (starts with `sk-ant-v1-`)
4. **Keep it secret!** 🔐

### 3. Have a Text Editor

You'll need to edit `.env` file:
- **VS Code** (recommended) - https://code.visualstudio.com/
- **Sublime Text** - https://www.sublimetext.com/
- **Notepad++** - https://notepad-plus-plus.org/
- **Any text editor works**

---

## 🚀 Installation Steps

### Step 1: Download Project

**Option A: From GitHub**
```bash
git clone https://github.com/yourusername/ai-pet-assistant.git
cd ai-pet-assistant
```

**Option B: Manual Download**
1. Download as ZIP from GitHub
2. Extract the folder
3. Open terminal in that folder

### Step 2: Verify Folder Structure

You should see:
```
📁 ai-pet-assistant/
  ├── main.js
  ├── package.json
  ├── renderer/
  ├── backend/
  └── README.md
```

If not, you're in the wrong folder!

### Step 3: Install Dependencies

```bash
npm install
```

**What happens:**
- Downloads ~300MB of packages
- Creates `node_modules/` folder
- Takes 2-5 minutes
- Shows progress bar

**Expected output:**
```
added 300+ packages, and audited 310 packages in 45s
```

**If it fails:**
```bash
# Clear cache
npm cache clean --force

# Try again
npm install
```

### Step 4: Create Configuration File

#### On macOS/Linux:
```bash
cp .env.example .env
```

#### On Windows (PowerShell):
```bash
copy .env.example .env
```

#### Or manually:
1. Copy `.env.example`
2. Rename copy to `.env`
3. Open with text editor

### Step 5: Add API Key

Open `.env` in your text editor:

```env
ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE
PET_PERSONALITY=fun
NODE_ENV=development
```

**Important:**
- Replace `YOUR_KEY_HERE` with your actual key
- Keep `sk-ant-v1-` prefix
- No quotes needed
- One line per setting

**Save the file!**

---

## 🎮 First Launch

### Start the Application

```bash
npm start
```

**What should happen:**
1. ✨ Electron window opens (2-3 seconds)
2. 🐾 Cute pet appears (animated)
3. 💬 Chat input ready
4. 🎉 You're ready!

### Verify Everything Works

In the app:
1. Type a message: "Hi there!"
2. Pet should respond with text
3. Pet should animate
4. Click the pet - it should react

**If something's wrong:**
1. Close the app
2. Check `.env` file again
3. Make sure API key is correct
4. Restart: `npm start`

---

## 🔧 Troubleshooting Installation

### Error: `command not found: npm`

**Cause:** Node.js not installed or not in PATH

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart terminal
3. Run: `npm --version`
4. Try `npm install` again

### Error: `EACCES: permission denied`

**Cause:** Permission issues on macOS/Linux

**Solution:**
```bash
sudo npm install
```

Or use Node Version Manager (NVM):
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
npm install
```

### Error: `module not found`

**Cause:** Installation incomplete or corrupted

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: `ANTHROPIC_API_KEY is not set`

**Cause:** `.env` file missing or incomplete

**Solution:**
1. Create `.env` file (not `.env.example`)
2. Add: `ANTHROPIC_API_KEY=sk-ant-v1-xxxxx`
3. Save file
4. Restart app

### Error: `Port 3000 already in use`

**Cause:** Another app using the port

**Solution:**
```bash
# Find process using port
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Blank Window / No Content

**Cause:** Renderer process crashed

**Solution:**
1. Press `F12` to open DevTools
2. Check Console for errors (red text)
3. Look at the error message
4. Restart app

---

## ✨ Post-Installation Setup

### 1. Select a Folder

Before using file features:
1. Click 🔒 button (Permissions)
2. Click "+ Add Folder"
3. Choose a folder (Documents, Downloads, etc.)
4. ✅ Now you can use file commands!

### 2. Configure Settings (Optional)

Click ⚙️ (Settings):
- Change pet personality (fun, coach, business, dev)
- Change pet type (cat, dog, fox)
- Settings auto-save

### 3. Test Everything

**Test chat:**
```
Type: "Hello!"
Pet should reply
```

**Test files:**
```
Type: "Show my files"
Pet should list files from selected folder
```

**Test history:**
```
Click 📋 button
Should see action log
```

---

## 📊 Installation Verification

After installation, verify:

- [ ] `npm install` completed without errors
- [ ] `.env` file exists in project root
- [ ] `ANTHROPIC_API_KEY=sk-ant-v1-...` in `.env`
- [ ] `npm start` opens Electron window
- [ ] Pet appears and animates
- [ ] Chat input accepts text
- [ ] You can send a message
- [ ] Pet responds with AI text
- [ ] Can select a folder with 🔒

**All checked? Installation successful! 🎉**

---

## 🆘 Still Having Issues?

### Check These:

1. **Terminal output** - Run with more logging:
   ```bash
   NODE_DEBUG=* npm start
   ```

2. **DevTools** - Press `F12` in app:
   - Check Console tab for errors
   - Look for red text
   - Note the error messages

3. **System info** - Verify:
   ```bash
   node --version  # Should be v14+
   npm --version   # Should be v6+
   ls -la .env     # Should exist
   ```

4. **API status** - Check:
   - API key is valid
   - You have API credits
   - Internet connection works

### Get Help:

- **Check README.md** - Feature overview
- **Check SETUP.md** - Troubleshooting guide
- **Check GETTING_STARTED.md** - Quick tips
- **Check DevTools console** - Error messages

---

## 🎓 Next Steps After Installation

1. **Read GETTING_STARTED.md** - Quick commands
2. **Read README.md** - Full features
3. **Try example commands** - Test file operations
4. **Customize pet** - Change appearance
5. **Build for others** - Create standalone app

---

## 🚀 Development Mode

For development/debugging:

```bash
npm run dev
```

This opens:
- ✅ DevTools by default
- ✅ Console logs visible
- ✅ File hot-reload
- ✅ Easier debugging

---

## 📦 System Cleanup

If you want to uninstall:

```bash
# Remove dependencies
rm -rf node_modules

# Remove lock file
rm package-lock.json

# Remove data files
rm .env
rm .permissions.json
rm .action-history.json
```

Then delete the entire folder.

---

## ✅ Installation Complete!

You're ready to use your AI Pet Assistant! 🐾

**Quick reminder:**
- 🔒 Select a folder before file operations
- ⚙️ Customize your pet in Settings
- 📋 Check History to see all actions
- 💬 Chat naturally - pet understands!

**Have fun! 🎉**
