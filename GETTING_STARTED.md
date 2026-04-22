# 🚀 Quick Start Guide - 5 Minutes

Get your AI Pet running in **5 minutes**!

## ⚡ TL;DR

```bash
# 1. Install dependencies (2 min)
npm install

# 2. Create .env with your API key (1 min)
cp .env.example .env
# Edit .env and add: ANTHROPIC_API_KEY=sk-ant-v1-xxxxx

# 3. Run the app (instant)
npm start

# 4. Select a folder (1 min)
# Click 🔒 → Add Folder

# Done! 🎉 Chat with your pet!
```

---

## 📝 What You Need

1. **Claude API Key** - Get free from https://console.anthropic.com/account/keys
2. **Node.js** - https://nodejs.org/ (v14+)
3. **2-5 minutes** of your time

---

## 🎯 Step by Step

### 1️⃣ Install (2 minutes)

```bash
npm install
```

Wait for it to finish. You'll see:
```
added 300+ packages...
```

### 2️⃣ Setup API Key (1 minute)

Copy example file:
```bash
cp .env.example .env
```

Edit `.env` - Add your key:
```env
ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE
```

Get key from: https://console.anthropic.com/account/keys

### 3️⃣ Run (instant)

```bash
npm start
```

**✨ App opens with your cute pet!**

### 4️⃣ Select Folder (1 minute)

Click 🔒 (Permissions) → "+ Add Folder" → Pick a folder

**Now you can use file commands!**

---

## 🎮 Try These First

### Chat Commands
```
"Hey, how are you?"
"Tell me a joke!"
"What's 2 + 2?"
```

### File Commands
```
"Show my files"
"Find PDFs"
"Cherche mes images"
```

### Pet Settings
Click ⚙️ to:
- Change personality (fun, coach, etc)
- Change pet type (cat, dog, fox)

---

## 🐛 Something Wrong?

| Problem | Fix |
|---------|-----|
| "Cannot find module" | Run: `npm install` |
| "API key error" | Check `.env` file has your key |
| "Folder access denied" | Click 🔒 and add folder |
| "Blank window" | Press `F12`, check console for errors |

---

## 📂 File Structure

```
📁 ai-pet-assistant/
  ├── .env              ← Your API key (don't share!)
  ├── main.js           ← App launcher
  ├── renderer/         ← Frontend
  ├── backend/          ← AI & files
  └── package.json      ← Dependencies
```

---

## 💡 Pro Tips

✅ **Do:**
- Use natural language: "Find my documents"
- Select small folders first for faster searches
- Check action history (📋) to see what happened
- Change pet personality (⚙️)

❌ **Don't:**
- Share your `.env` file
- Commit to GitHub with API key
- Select your entire drive (too slow!)
- Close DevTools unless debugging

---

## 🎯 Next

Ready for more? See **SETUP.md** for:
- Advanced configuration
- Building standalone app
- Customizing pet appearance
- Troubleshooting guide

---

## ✨ You're Done!

Your AI Pet is ready to help! 🐾

**Want to customize?** Edit files in:
- `renderer/` - Change UI/animations
- `backend/` - Change AI behavior
- `.env` - Change settings

**Questions?** Check SETUP.md or README.md

**Enjoy! 🎉**
