# 🐾 AI Pet Assistant - Usage Guide

Learn how to use every feature of your AI Pet Assistant!

---

## 🎮 Basic Controls

### Chat with Your Pet

1. **Type a message** in the input field
2. **Press Enter** or click Send button
3. **Wait for response** - pet shows thinking animation
4. **See your pet react** - animations show emotions

### Pet Behavior

- 🚶 **Walks around** when idle
- 😴 **Sleeps** after 10 seconds of inactivity
- 👀 **Follows your mouse** with eyes
- 😊 **Reacts to clicks** - click the pet for cute reaction

---

## 💬 Chat Examples

### Fun Conversations

```
You:  "Hello pet!"
Pet:  "Hey! Ready for adventure? 🎉"

You:  "What's your name?"
Pet:  "I don't have a name yet - you decide! 🐱"

You:  "Tell me a joke"
Pet:  "Why did the file go to school? To get better organized! 📁😄"
```

### File-Related Questions

```
You:  "Find my PDFs"
Pet:  "🔍 Found 12 files..."

You:  "Range mes fichiers"
Pet:  "🎯 Organizing files by type..."

You:  "Show all documents"
Pet:  "📂 Files in folder..."
```

### Getting Help

```
You:  "What can you do?"
Pet:  "I can chat, find files, and keep you company! 🐾"

You:  "Help"
Pet:  "Try asking me to find files or chat! 💬"
```

---

## 📂 File Management

### Selecting a Folder

1. Click **🔒 icon** (top right of chat)
2. Click **"+ Add Folder"** button
3. Browse and **select a folder**
4. Pet says: "📂 Folder selected!"

### Viewing Allowed Folders

- Click 🔒 icon
- See list of allowed folders
- Each folder has a "Revoke" button

### Revoking Access

1. Click 🔒 icon
2. Click "Revoke" next to folder name
3. Pet will no longer access that folder

---

## 🔍 File Operations

### Search Files

**Trigger words:** Find, search, trouve, cherche, look for

```
You:  "Find my images"
Pet:  "Found 24 files matching 'image'"

You:  "Cherche les PDFs"
Pet:  "Trouvé 8 fichiers..."

You:  "Search for spreadsheets"
Pet:  "Found 5 files matching 'spreadsheet'"
```

**How it works:**
1. Pet analyzes your message
2. Searches allowed folder
3. Returns matching files (up to 10 shown)
4. Shows full count

### List Files

**Trigger words:** List, show, affiche, liste

```
You:  "Show me files"
Pet:  "📂 Files in folder: (list appears)"

You:  "What's in my folder?"
Pet:  "📂 17 files found..."
```

### Organize by Type

**Trigger words:** Organize, range, sort, trie

```
You:  "Organize my files"
Pet:  "🎯 Organizing files by type..."
Pet:  "✅ Files organized into: Images, Documents, Videos, Audio"
```

**What it does:**
- Creates folders: Images, Documents, Videos, Audio
- Moves files by extension
- Groups: .jpg .png → Images | .pdf .doc → Documents | etc.

---

## ⚙️ Settings & Customization

### Change Pet Type

1. Click **⚙️ icon** (settings)
2. Select pet type:
   - 🐱 **Cat** - agile, curious
   - 🐕 **Dog** - friendly, energetic
   - 🦊 **Fox** - clever, sly
3. Setting saved automatically

### Change Pet Personality

1. Click **⚙️ icon**
2. Select personality:
   - 🎉 **Fun & Playful** - witty, sarcastic, jokes
   - 💪 **Coach & Motivating** - encouraging, supportive
   - 💼 **Professional** - efficient, organized
   - 👨‍💻 **Developer** - technical, code-aware
3. Pet responds in new style immediately

### Examples by Personality

**Same question, different personalities:**

```
You: "Can you help me find files?"

Fun Pet:        "Heck yeah! Let's hunt! 🎉"
Coach Pet:      "Absolutely! You've got this! 💪"
Business Pet:   "Certainly. File search ready. 📊"
Dev Pet:        "Sure, I can grep through that. 👨‍💻"
```

---

## 📋 Action History

### View All Actions

1. Click **📋 icon** (top right)
2. See list of recent actions
3. Each item shows:
   - ✅ or ❌ (success/error)
   - Action type (chat, file-search, etc.)
   - Timestamp
   - Any errors

### Understanding the History

```
✅ files-searched     | 2024-04-22 10:30:45
   Searched for "PDF" in Documents folder, found 5 files

✅ folder-selected    | 2024-04-22 10:25:20
   Selected folder: /Users/nate/Documents

❌ files-organized    | 2024-04-22 10:20:15
   Error: Permission denied

✅ chat               | 2024-04-22 10:15:00
   User: "Hello!" → Pet response sent
```

### Using History for Debugging

- See if actions succeeded or failed
- Check timestamps for what happened when
- Verify file operations were executed
- Troubleshoot permission issues

---

## 🔒 Permissions & Security

### How Permissions Work

✅ **What your pet CAN do:**
- Access folders YOU selected
- List files in those folders
- Search within allowed folders
- Organize files
- Rename files

❌ **What your pet CANNOT do:**
- Access other folders
- Access system files
- Delete files
- Access protected folders
- Browse outside approved paths

### Best Practices

1. **Start with one folder** - e.g., Downloads
2. **Add more as needed** - gradually expand access
3. **Review permissions** - Check 🔒 occasionally
4. **Revoke unused** - Remove old folder access

### Folder Examples

**Good choices:**
- 📁 Downloads
- 📁 Documents
- 📁 Pictures
- 📁 Projects
- 📁 Work

**NOT recommended:**
- 📁 System folders
- 📁 /Applications (macOS)
- 📁 /Windows (Windows)
- 📁 Home directory root

---

## 💬 Communication Features

### Conversation Memory

- Pet remembers last 10 messages
- Creates context for better responses
- Resets between app restarts
- Keeps conversations natural

### Pet Reactions

Your pet shows different reactions:

| State | When | Animation |
|-------|------|-----------|
| 😴 Sleeping | After 10 seconds idle | Z Z Z |
| 🚶 Walking | Random movement | Smooth walk cycle |
| 😊 Happy | After being clicked | Scale up + smile |
| 💭 Thinking | During chat response | Pause + think pose |
| 👀 Alert | Mouse nearby | Eyes follow |

### Emotional Responses

Pet's mood adapts to:
- Your message tone
- Activity level
- Conversation topic
- Current state

---

## 🎯 Advanced Tips

### File Search Patterns

```
"Find JPG files"          → Searches for .jpg extension
"Cherche documents"       → French search
"Look for 2024 photos"    → Searches for "2024" in name
"PDF files"               → Matches .pdf files
```

### Natural Language

Pet understands variations:
```
"Find"    = "Search"     = "Cherche"
"Organize" = "Arrange"   = "Range"
"Show"    = "List"       = "Affiche"
```

### Command Combinations

```
"Find and organize"       → Searches, then suggests organize
"Show all PDFs"          → Lists + filters for PDFs
"Cherche et affiche"     → French search + list
```

---

## 🎨 Customization Ideas

### Make It Personal

1. **Chat with personality:**
   - Developer? Use "Dev" mode
   - Need motivation? Use "Coach" mode
   - Just having fun? Use "Fun" mode

2. **Choose your pet:**
   - Cat - mysterious & independent
   - Dog - loyal & energetic
   - Fox - clever & playful

3. **Organize your workflow:**
   - Create folder groups
   - Use descriptive names
   - Review history often

### Tips for Best Experience

- ✨ **Click pet often** - builds connection
- 🗣️ **Talk naturally** - no special syntax needed
- 📁 **Organize regularly** - keeps folder tidy
- 🔒 **Review permissions** - stay aware of access
- 👀 **Watch pet animations** - they're cute!

---

## 🆘 Common Issues & Solutions

### "No folders selected yet"

**Issue:** Pet can't find files

**Solution:**
1. Click 🔒 icon
2. Click "+ Add Folder"
3. Select a folder with files

### "Found 0 files"

**Issue:** Search returned nothing

**Solutions:**
1. Check search term spelling
2. Verify folder has files
3. Try broader search term
4. Select different folder

### Pet not responding

**Issue:** Chat not working

**Solutions:**
1. Check API key in .env
2. Verify internet connection
3. Check Console (F12) for errors
4. Restart app: Close and `npm run dev`

### File operations not working

**Issue:** Can't find/organize files

**Solutions:**
1. Select folder first (🔒 button)
2. Check folder has files
3. Try with different folder
4. Verify permissions (🔒)

### Animation laggy

**Issue:** Pet movement stutters

**Solutions:**
1. Close DevTools (F12)
2. Close other apps
3. Use Production mode: `npm start`
4. Reduce other browser tabs

---

## 🚀 Power User Mode

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Enter | Send message |
| Ctrl+A | Select all |
| Ctrl+C | Copy |
| F12 | Open DevTools (dev mode) |
| Ctrl+R | Refresh |

### Command Chaining

```
You: "Find PDFs and show me"
Pet: (searches) → (displays results)

You: "Organize documents"
Pet: (creates folders) → (moves files)
```

### Batch Operations

Future versions will support:
- [ ] Delete files (with confirmation)
- [ ] Move files between folders
- [ ] Create new folders
- [ ] Rename multiple files

---

## 📊 Data & Privacy

### What Gets Logged

- ✅ Chat messages (yours & pet's)
- ✅ File operations (search, organize)
- ✅ Timestamps
- ✅ Success/error status

### What's NOT Logged

- ❌ API keys
- ❌ Personal data
- ❌ File contents
- ❌ System information

### View Logs

Click 📋 button to see `.action-history.json` data in UI.

Access file directly:
```bash
# macOS/Linux
cat .action-history.json

# Windows
type .action-history.json
```

---

## 🎓 Learning More

### Explore Features

- Try each personality
- Click pet repeatedly for reactions
- Move mouse around pet
- Try file operations in different folders

### Read the Code

Check these files to understand:
- `renderer/pet.js` - Animation logic
- `renderer/chat.js` - Chat interface
- `backend/aiService.js` - Claude API
- `backend/fileManager.js` - File ops

### Experiment

- Change colors in pet.js
- Modify personalities in aiService.js
- Add new commands in chat.js
- Test different folders

---

## ✨ Have Fun!

Your AI pet is designed to be:
- 😊 **Fun to interact with**
- 🐾 **Helpful for file management**
- 🔐 **Safe and transparent**
- 🎨 **Customizable**

**Enjoy your new digital companion!** 🐾

---

**Need help?** Check:
- SETUP.md - Installation help
- README.md - Project overview
- Troubleshooting section in SETUP.md
