# 🐾 AI Pet Assistant - Installation Guide

Complete step-by-step guide to get your AI Pet Assistant running.

## 📋 Prerequisites

Before starting, make sure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Claude API Key** - [Get it here](https://console.anthropic.com/account/keys)
- **Git** (optional, for cloning)

### Check Installation

```bash
node --version  # Should be v14+
npm --version   # Should be v6+
```

## 🚀 Quick Start (5 minutes)

### Step 1: Get the Code

**Option A - Clone from Git:**
```bash
git clone <your-repo-url>
cd ai-pet-assistant
```

**Option B - Download ZIP:**
- Download the project folder
- Extract it
- Open terminal in the folder

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- `electron` - Desktop framework
- `@anthropic-ai/sdk` - Claude API SDK
- `dotenv` - Environment variables

### Step 3: Configure API Key

1. Copy the example env file:
```bash
cp .env.example .env
```

2. Edit `.env` file and add your Claude API key:
```
ANTHROPIC_API_KEY=sk-ant-v1-xxxxxxxxxxxx
PET_PERSONALITY=fun
NODE_ENV=development
```

**How to get your API key:**
1. Go to https://console.anthropic.com/account/keys
2. Click "Create Key"
3. Copy the key
4. Paste it in `.env`

### Step 4: Run the App

```bash
npm run dev
```

The app should open in ~3 seconds! 🎉

If something went wrong, check the **Troubleshooting** section below.

---

## 📁 Project Structure Explained

```
ai-pet-assistant/
│
├── main.js                 # ⚙️ Main Electron process
│   └── Manages windows, IPC, backend services
│
├── preload.js              # 🔐 Security bridge
│   └── Safe API for renderer process
│
├── package.json            # 📦 Dependencies
├── .env.example            # 🔑 Config template
├── .env                    # 🔑 Your actual config (create this!)
│
├── renderer/               # 🎨 Frontend (User sees this)
│   ├── index.html          # Main UI layout
│   ├── styles.css          # All styling
│   ├── pet.js              # Pet animation logic (Canvas)
│   ├── chat.js             # Chat interface & AI
│   └── permissions.js      # Permissions & settings UI
│
├── backend/                # ⚙️ Backend (Node.js services)
│   ├── aiService.js        # Claude API integration
│   ├── fileManager.js      # File operations (safe)
│   ├── logger.js           # Action history logging
│   └── permissions.js      # Permission system
│
├── assets/                 # 🎨 Images/icons
│   └── pet-sprites/        # Pet graphics
│
├── README.md               # 📚 Project overview
├── SETUP.md                # 👈 This file
└── USAGE.md                # 🎮 How to use the app

.permissions.json           # 📁 Allowed folders (auto-created)
.action-history.json        # 📋 Action logs (auto-created)
```

---

## 🔧 Development vs Production

### Development Mode
```bash
npm run dev
```
- Opens DevTools (F12)
- Debugging enabled
- Fast reload

### Production Mode
```bash
npm start
```
- No DevTools
- Cleaner interface
- Optimized

---

## 🎯 First Steps After Launch

1. **Select a Folder**
   - Click 🔒 icon
   - Click "+ Add Folder"
   - Choose a folder (e.g., Downloads, Documents)
   - Pet says: "📂 Folder selected!"

2. **Talk to Your Pet**
   - Type: "Hello!"
   - Your pet responds with Claude AI
   - Pet shows emotions and animations

3. **Try File Commands**
   - Type: "Find my PDFs"
   - Type: "Liste les fichiers"
   - Type: "Show documents"

4. **Customize**
   - Click ⚙️ for settings
   - Change pet type (cat/dog/fox)
   - Change personality (fun/coach/business/dev)

---

## 🔐 Security Notes

The app is designed to be **safe and transparent**:

✅ **Only accesses folders YOU select**
✅ **No system-wide file access**
✅ **No hidden operations**
✅ **All actions logged**
✅ **You can revoke permissions anytime**

---

## 🐛 Troubleshooting

### Error: "Cannot find module '@anthropic-ai/sdk'"

**Solution:**
```bash
npm install
# Then try again
npm run dev
```

### Error: "I need your Claude API key!"

**Solution:**
1. Check you created `.env` file (NOT `.env.example`)
2. Verify the key is correct in `.env`
3. Restart the app: `npm run dev`

**API Key Help:**
- Get key: https://console.anthropic.com/account/keys
- It should start with `sk-ant-v1-`
- Don't share your key publicly!

### Pet doesn't show/animate

**Solution:**
1. Open DevTools: Press F12
2. Check Console for errors
3. Try refreshing: Ctrl+R
4. Restart: Close and `npm run dev` again

### "No folders selected yet"

**Solution:**
1. Click 🔒 icon
2. Click "+ Add Folder"
3. Select a folder with files

### App won't start

**Solution:**
1. Make sure Node.js is installed: `node --version`
2. Make sure in correct folder: `ls` (should show `main.js`)
3. Clean install:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### File operations not working

**Solution:**
1. Check folder was selected (🔒 button)
2. Make sure folder has files
3. Check Console (F12) for errors
4. Try with a different folder

---

## 📚 Next Steps

### Want to customize?

**Change Pet Colors:**
- Edit `renderer/pet.js`
- Look for `this.ctx.fillStyle = '#FFA500'`
- Change hex colors

**Change Pet Personality:**
- Edit `backend/aiService.js`
- Modify `this.personalities` object
- Change system prompts

**Add New Commands:**
- Edit `renderer/chat.js`
- Add keywords in `handleFileOperations()`
- Implement new handlers

### Want to deploy?

See **Building for Production** section in README.md

### Want to understand the code?

1. Start with `main.js` - entry point
2. Read `preload.js` - understand IPC
3. Check `renderer/` - how UI works
4. Study `backend/` - server logic

---

## 💻 Commands Reference

```bash
# Install dependencies
npm install

# Development (with DevTools)
npm run dev

# Production
npm start

# Build executable (creates .exe on Windows)
npm run build

# Clean install
rm -rf node_modules
npm install
```

---

## ⚡ Performance Tips

1. **Keep conversation history short** - Set in `aiService.js`
2. **Limit file search results** - Set in `fileManager.js`
3. **Close DevTools** - Reduces memory usage
4. **Use Production mode** - `npm start`

---

## 🆘 Still Having Issues?

### Check These:

1. **Node.js installed?**
   ```bash
   node --version
   ```

2. **Dependencies installed?**
   ```bash
   npm list
   ```

3. **API key valid?**
   - Go to https://console.anthropic.com/account/keys
   - Check if key still works
   - Check if you have API credits

4. **In correct folder?**
   ```bash
   ls  # Should show: main.js, package.json, renderer/, backend/
   ```

5. **Port conflict?**
   - Electron auto-assigns ports
   - Usually not an issue

### Debug Mode

Run with logging:
```bash
npm run dev 2>&1 | tee debug.log
```

Check `debug.log` for errors.

---

## 🎓 Learning Resources

- **Electron Docs:** https://www.electronjs.org/docs
- **Claude API:** https://docs.anthropic.com
- **Node.js Docs:** https://nodejs.org/docs/
- **Canvas API:** https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

---

## ✅ Verification Checklist

Before considering setup complete:

- [ ] Node.js installed
- [ ] npm install successful (no red errors)
- [ ] .env file created with API key
- [ ] `npm run dev` opens the app
- [ ] Pet appears on screen
- [ ] Can type in chat
- [ ] Pet responds to messages
- [ ] Can select folder (🔒 button)
- [ ] Can see file list

If all checked ✅ - **You're ready to go!** 🎉

---

**Need help?** Check USAGE.md for how to use all features!
