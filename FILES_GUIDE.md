# 📁 Complete Files Guide

All files in your AI Pet Assistant project explained.

---

## 📋 Quick Navigation

### 📖 **Documentation (Start Here!)**
- **GETTING_STARTED.md** ⚡ - 5-minute quick start
- **SETUP.md** 📚 - Detailed setup guide
- **INSTALLATION.md** 📦 - Installation troubleshooting
- **PORTFOLIO.md** 🎓 - Why this project is great for interviews
- **README.md** 📖 - Features overview
- **FILES_GUIDE.md** 📁 - This file

### ⚙️ **Configuration**
- **.env** 🔑 - Your API key (CREATE THIS!)
- **.env.example** 📋 - Template for .env
- **.gitignore** 🚫 - What to ignore in Git
- **package.json** 📦 - Dependencies list

### 🖥️ **Main App**
- **main.js** 🎛️ - Electron app launcher
- **preload.js** 🔐 - Security bridge

### 🎨 **Frontend (renderer/)**
- **renderer/index.html** 🏠 - Page structure
- **renderer/styles.css** 🎨 - All styling
- **renderer/pet.js** 🐾 - Pet animations
- **renderer/chat.js** 💬 - Chat interface
- **renderer/permissions.js** 🔒 - Permissions UI

### 🧠 **Backend (backend/)**
- **backend/config.js** ⚙️ - Configuration
- **backend/aiService.js** 🤖 - Claude API
- **backend/fileManager.js** 📂 - File operations
- **backend/logger.js** 📝 - Action logging
- **backend/permissions.js** 🔑 - Permission system

---

## 📚 Reading Order

### For Quick Start:
1. ✨ **GETTING_STARTED.md** (5 min)
2. 🚀 **npm install && npm start**
3. 🐾 Start using!

### For Full Understanding:
1. 📖 **README.md** - Feature overview
2. 📦 **INSTALLATION.md** - Setup details
3. 📂 **FILES_GUIDE.md** - This file
4. 💼 **PORTFOLIO.md** - Interview tips

### For Development:
1. 🎛️ **main.js** - App structure
2. 🎨 **renderer/** - Frontend code
3. 🧠 **backend/** - Backend logic
4. ⚙️ **package.json** - Dependencies

---

## 🔐 Files You Must Create

### `.env` File (CRITICAL!)

```bash
cp .env.example .env
```

Then edit `.env`:
```env
ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE
PET_PERSONALITY=fun
NODE_ENV=development
```

**⚠️ This file must exist to run the app!**

---

## 📖 Documentation Files

### GETTING_STARTED.md ⚡
**When:** First time using the app
**Contains:**
- 5-minute quick start
- Basic commands
- Keyboard shortcuts
- Common problems

**Read this first!**

### SETUP.md 📚
**When:** Initial installation
**Contains:**
- Step-by-step setup
- Troubleshooting guide
- Development tips
- Security checklist

**Most comprehensive guide**

### INSTALLATION.md 📦
**When:** Installation issues
**Contains:**
- System requirements
- Detailed installation steps
- Pre-installation checklist
- Error solutions
- Post-installation setup

**For installation help**

### PORTFOLIO.md 🎓
**When:** Before interviews
**Contains:**
- What the project demonstrates
- Security best practices shown
- Technical decisions explained
- Interview questions & answers
- Resume bullet points
- Learning outcomes

**For career advancement**

### README.md 📖
**When:** Understanding features
**Contains:**
- Feature overview
- Project structure
- Usage examples
- Customization guide
- Troubleshooting

**Feature documentation**

### FILES_GUIDE.md 📁
**When:** Understanding file organization
**Contains:**
- File descriptions
- Reading order
- What each file does
- Code location guide

**Navigation guide**

---

## ⚙️ Configuration Files

### .env
**Purpose:** Store sensitive data
**Contains:**
```env
ANTHROPIC_API_KEY=your_key
PET_PERSONALITY=fun
NODE_ENV=development
```
**⚠️ Never commit to Git!**
**🔑 Your API key goes here!**

### .env.example
**Purpose:** Template for .env
**How to use:**
```bash
cp .env.example .env
```
**Safe to commit to Git**

### package.json
**Purpose:** List dependencies
**Contains:**
- App name & version
- Dependencies (Electron, Claude SDK, etc.)
- Scripts (start, dev, build)
- Metadata

**Do NOT edit manually!**
**Use: npm install (to update)**

### .gitignore
**Purpose:** Tell Git what to ignore
**Contains:**
- node_modules/
- .env (SECRET!)
- .action-history.json
- .permissions.json
- IDE files

**Prevents leaking secrets**

---

## 🖥️ Main Application Files

### main.js
**Purpose:** Electron main process
**What it does:**
- Creates app window
- Handles IPC messages
- Manages file operations
- Integrates all services

**Key functions:**
```javascript
createWindow()      // Opens app window
ipcMain.handle()    // Handles requests from renderer
initializeServices()// Starts backend services
```

**When to edit:**
- Add new IPC handlers
- Change window properties
- Modify app lifecycle

### preload.js
**Purpose:** Security bridge
**What it does:**
- Exposes safe APIs to renderer
- Implements sandboxing
- Protects from injection

**Key functions:**
```javascript
contextBridge.exposeInMainWorld()
// Safely exposes petAPI to renderer
```

**When to edit:**
- Add new API methods
- Change permission scope

---

## 🎨 Frontend Files (renderer/)

### index.html
**Purpose:** App structure
**Contains:**
- Pet canvas element
- Chat interface
- Buttons (history, permissions, settings)
- Modal dialogs

**Structure:**
```html
<div class="pet-area">       <!-- Left side -->
<div class="chat-panel">     <!-- Right side -->
<div class="modal">          <!-- Popups -->
```

### styles.css
**Purpose:** All styling
**Contains:**
- Colors (purple/blue gradient)
- Layout (flexbox)
- Animations (popIn, slideIn)
- Components (buttons, inputs, modals)

**Key sections:**
```css
.pet-area { }      /* Left panel */
.chat-panel { }    /* Right panel */
.modal { }         /* Dialogs */
.chat-message { }  /* Chat bubbles */
```

### pet.js
**Purpose:** Pet animation logic
**Contains:**
- Pet class with animation
- 3 pet types (cat, dog, fox)
- 5 states (idle, walking, sleeping, happy, thinking)
- Canvas drawing

**Key methods:**
```javascript
new Pet()          // Initialize
update()           // Update animation
draw()             // Draw to canvas
setPetType()       // Change pet
speak()            // Show bubble
```

**Drawing functions:**
- `drawCat()`      // Orange cat
- `drawDog()`      // Brown dog
- `drawFox()`      // Red fox

### chat.js
**Purpose:** Chat interface logic
**Contains:**
- ChatManager class
- Message sending
- File operation detection
- API calls

**Key methods:**
```javascript
sendMessage()           // Send to Claude
addMessage()            // Display message
handleFileOperations()  // File commands
```

### permissions.js
**Purpose:** Permissions & settings UI
**Contains:**
- PermissionsUI class
- Folder management
- Settings UI
- Action history display

**Key methods:**
```javascript
selectFolder()      // Add folder
revokeFolder()      // Remove access
showHistoryModal()  // View history
setupPersonalitySelector()  // Settings
```

---

## 🧠 Backend Files (backend/)

### config.js
**Purpose:** Centralized configuration
**Contains:**
- API settings (model, tokens, temperature)
- Chat settings (history length, timeout)
- File settings (extensions, limits)
- UI settings (pet types, personalities)

**How to use:**
```javascript
const config = require('./config');
config.api.maxTokens  // Get a setting
config.isDevelopment() // Check environment
```

**When to edit:**
- Change API parameters
- Add new personalities
- Adjust limits

### aiService.js
**Purpose:** Claude API integration
**Contains:**
- Anthropic client initialization
- Personality system
- Conversation history
- Error handling

**Key methods:**
```javascript
getChatResponse(message)    // Chat with Claude
setPersonality(type)        // Change personality
clearHistory()              // Reset conversation
```

**Personalities:**
```javascript
fun      // Playful, witty, emoji
coach    // Motivational, warm
business // Professional, organized
dev      // Code-friendly, technical
```

### fileManager.js
**Purpose:** Safe file operations
**Contains:**
- File listing
- File search
- File rename/delete
- File organization (by type, date)
- Storage statistics

**Key methods:**
```javascript
listFiles(path)             // List files
searchFiles(path, query)    // Search files
renameFile(path, old, new)  // Rename
deleteFile(path, name)      // Delete
organizeByType(path)        // Sort by type
organizeByDate(path)        // Sort by date
getStorageInfo(path)        // Disk usage
```

**Safety features:**
- Path traversal prevention
- Inaccessible folder skipping
- Conflict detection
- Error recovery

### logger.js
**Purpose:** Action logging
**Contains:**
- Action history storage
- Logging methods
- History persistence
- History retrieval

**Key methods:**
```javascript
logAction(action, data)     // Log success
logError(action, error)     // Log error
getHistory(limit)           // Get recent actions
clearHistory()              // Reset log
```

**Logged events:**
```
chat, files-searched, file-renamed, file-deleted,
folder-created, file-duplicated, files-organized,
folder-selected, folder-revoked
```

### permissions.js
**Purpose:** Permission management
**Contains:**
- Allowed folders tracking
- Permission persistence
- Permission validation

**Key methods:**
```javascript
isAllowed(path)           // Check permission
addAllowedFolder(path)    // Grant access
removeAllowedFolder(path) // Revoke access
getAllowedFolders()       // List allowed
```

**Storage:** `.permissions.json`

---

## 🔄 Data Flow

### Chat Message Flow:
```
User types in input
    ↓
chat.js: sendMessage()
    ↓
IPC to main.js
    ↓
main.js: ipcMain.handle('chat:send')
    ↓
aiService.js: getChatResponse()
    ↓
Claude API
    ↓
Response back through IPC
    ↓
chat.js: addMessage()
    ↓
Message displays in UI
```

### File Operation Flow:
```
User: "Find my PDFs"
    ↓
chat.js: handleFileOperations()
    ↓
Detects "search" keyword
    ↓
Calls window.petAPI.searchFiles()
    ↓
IPC to main.js
    ↓
fileManager.js: searchFiles()
    ↓
Returns results
    ↓
chat.js: Displays results
```

### Permission Flow:
```
User clicks 🔒
    ↓
permissions.js: showPermissionsModal()
    ↓
Displays allowed folders
    ↓
User clicks "+ Add Folder"
    ↓
window.petAPI.selectFolder()
    ↓
IPC to main.js
    ↓
Dialog opens (native file picker)
    ↓
permissionsManager.addAllowedFolder()
    ↓
Saved to .permissions.json
    ↓
UI updates
```

---

## 🔍 Where to Find Things

### "How do I..."

| Task | File | Function |
|------|------|----------|
| Change pet colors | `renderer/pet.js` | `drawCat()`, `drawDog()`, `drawFox()` |
| Change app colors | `renderer/styles.css` | `.pet-area`, `.chat-panel` |
| Add new personality | `backend/aiService.js` | `this.personalities` |
| Change API model | `backend/config.js` | `config.api.model` |
| Add new command | `renderer/chat.js` | `handleFileOperations()` |
| Change chat limit | `backend/config.js` | `config.chat.maxHistoryLength` |
| Add logging | `backend/logger.js` | `logAction()` |
| Change permissions | `backend/permissions.js` | `AllowedFolders` |
| Edit window size | `main.js` | `new BrowserWindow()` |
| Add new modal | `renderer/index.html` | `<div class="modal">` |

---

## 📊 File Sizes (Approximate)

| File | Size | Lines |
|------|------|-------|
| main.js | 5KB | 150 |
| renderer/pet.js | 20KB | 600 |
| renderer/chat.js | 8KB | 250 |
| backend/fileManager.js | 12KB | 350 |
| backend/aiService.js | 5KB | 150 |
| README.md | 8KB | 250 |
| SETUP.md | 15KB | 450 |

**Total Code: ~75KB**
**Total Docs: ~40KB**

---

## 🚀 Development Workflow

### Making Changes:

1. **Edit a file**
   ```bash
   code backend/aiService.js  # Or use your editor
   ```

2. **Save file**
   ```
   Ctrl+S (or Cmd+S)
   ```

3. **Reload app**
   ```
   Ctrl+R in app window
   ```

4. **Check DevTools**
   ```
   F12 to open console
   ```

5. **See changes**
   Immediately visible

---

## 💾 Generated Files (Don't Edit)

### Automatically Created:

| File | Created By | Purpose |
|------|-----------|---------|
| `.permissions.json` | Permissions system | Stores allowed folders |
| `.action-history.json` | Logger | Stores action log |
| `node_modules/` | npm | All dependencies |
| `package-lock.json` | npm | Dependency versions |

**⚠️ Don't commit these to Git!**

---

## ✅ Before Sharing

### Remove These:
```bash
rm .env                    # Your API key!
rm .permissions.json       # User data
rm .action-history.json    # User data
rm -rf node_modules        # Large!
rm package-lock.json       # Regenerated
```

### Keep These:
```bash
# Documentation
README.md
SETUP.md
GETTING_STARTED.md
INSTALLATION.md
PORTFOLIO.md

# Code
main.js
preload.js
package.json
renderer/
backend/

# Config templates
.env.example
.gitignore
```

---

## 🎯 File Organization Principles

### Why This Structure:

1. **Separation of Concerns**
   - `renderer/` - Only UI code
   - `backend/` - Only business logic
   - `main.js` - Only app lifecycle

2. **Security**
   - `preload.js` - Limited API exposure
   - `permissions.js` - Access control
   - `.env` - Secret management

3. **Modularity**
   - Each backend service is independent
   - Easy to test
   - Easy to modify

4. **Scalability**
   - New services can be added
   - New features don't need main refactor
   - Configuration centralized

---

## 📞 Quick Reference

### File to Edit For:

**UI Changes** → `renderer/styles.css` or `renderer/index.html`

**Pet Behavior** → `renderer/pet.js`

**Chat Responses** → `backend/aiService.js`

**File Operations** → `backend/fileManager.js`

**Settings** → `backend/config.js`

**App Startup** → `main.js`

**Security** → `preload.js` or `backend/permissions.js`

**Logging** → `backend/logger.js`

---

**Ready to code? Start with your file changes, then reload the app! 🚀**
