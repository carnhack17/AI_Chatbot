# 🔧 AI Pet Assistant - Development Guide

Guide for developers who want to modify and extend the project.

---

## 🏗️ Architecture Overview

### Electron IPC Architecture

```
┌─────────────────────────────────────────┐
│         RENDERER PROCESS                │
│  (User Interface in renderer/)          │
│                                         │
│  • pet.js (Canvas animations)           │
│  • chat.js (UI interactions)            │
│  • permissions.js (Settings UI)         │
└──────────────┬──────────────────────────┘
               │
        IPC Messages (preload.js)
               │
┌──────────────▼──────────────────────────┐
│         MAIN PROCESS (main.js)          │
│  (Electron & Node.js services)          │
│                                         │
│  • Window management                    │
│  • IPC handlers                         │
│  • Backend service coordination         │
└──────────────┬──────────────────────────┘
               │
      ┌────────┴────────┬──────────────┬────────────┐
      │                 │              │            │
      ▼                 ▼              ▼            ▼
┌───────────┐  ┌──────────────┐  ┌────────┐  ┌──────────┐
│  Claude   │  │ File Manager │  │ Logger │  │Permission│
│   API     │  │  (Node.js)   │  │(Node.js)│ │ Manager  │
└───────────┘  └──────────────┘  └────────┘  └──────────┘
```

### Data Flow

1. **User Input** (Renderer)
   - Type message or click
   - UI responds immediately

2. **IPC Communication**
   - Renderer sends via `petAPI.xxx()`
   - Main process handles via `ipcMain.handle()`

3. **Backend Processing** (Main)
   - Services process request
   - Database/file operations
   - Logging

4. **Response** (Back to Renderer)
   - IPC returns result
   - UI updates
   - Pet animates

---

## 📝 Key Files & What They Do

### Main Entry Point

**`main.js`** - Electron main process
- Creates window
- Initializes services
- Handles all IPC calls
- Manages app lifecycle

**Key functions:**
- `createWindow()` - Opens app window
- `initializeServices()` - Starts backend
- IPC handlers - Process requests

### Security Layer

**`preload.js`** - Sandbox bridge
- Exposes safe APIs only
- Blocks dangerous functions
- Maps to backend services

**Always update this when adding new IPC calls!**

### Frontend (Renderer)

**`renderer/index.html`** - UI structure
- Chat area
- Pet canvas
- Modal dialogs

**`renderer/styles.css`** - All styling
- Layout (flexbox)
- Colors & animations
- Responsive design

**`renderer/pet.js`** - Pet animation engine
- Canvas drawing (Canvas API)
- State machine (idle/walk/sleep/etc)
- Mouse tracking
- Animation loops

**`renderer/chat.js`** - Chat interface
- Message display
- Input handling
- File operation detection
- IPC calls to backend

**`renderer/permissions.js`** - Settings UI
- Folder selection
- Permission management
- History display
- Settings persistence

### Backend (Node.js)

**`backend/aiService.js`** - Claude API integration
- Message history management
- API calls to Anthropic
- Error handling
- Personality system

**`backend/fileManager.js`** - File operations
- List files
- Search files
- Organize by type
- Path validation

**`backend/logger.js`** - Audit trail
- Action logging
- History persistence
- Query history

**`backend/permissions.js`** - Permission system
- Folder whitelist
- Path validation
- Permission persistence

---

## 🔧 How to Extend

### Add a New Pet Type

**File:** `renderer/pet.js`

1. Add case to `draw()` method:
```javascript
case 'rabbit':
    this.drawRabbit();
    break;
```

2. Create drawing function:
```javascript
drawRabbit() {
    const x = this.x;
    const y = this.y;
    
    // Draw body, head, ears, etc using Canvas API
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.beginPath();
    this.ctx.ellipse(x, y, 25, 30, 0, 0, Math.PI * 2);
    this.ctx.fill();
    
    // ... more drawing code
}
```

3. Update selector in `renderer/index.html`:
```html
<select id="petTypeSelect">
    <option value="cat">🐱 Cat</option>
    <option value="dog">🐕 Dog</option>
    <option value="fox">🦊 Fox</option>
    <option value="rabbit">🐰 Rabbit</option>
</select>
```

### Add a New Personality

**File:** `backend/aiService.js`

1. Add to personalities object:
```javascript
this.personalities = {
    fun: "...",
    coach: "...",
    business: "...",
    dev: "...",
    pirate: "You be a pirate pet assistant, yarr! 🏴‍☠️ ..."
};
```

2. Update settings:
```html
<!-- renderer/index.html -->
<option value="pirate">🏴‍☠️ Pirate</option>
```

### Add a New File Operation

**Example: Delete duplicates**

1. **Add method to FileManager:**
```javascript
// backend/fileManager.js
async deleteDuplicates(folderPath) {
    const files = await fs.readdir(folderPath);
    const hashes = new Map();
    
    for (const file of files) {
        const hash = await this.getFileHash(file);
        if (hashes.has(hash)) {
            // Delete duplicate
            await fs.unlink(path.join(folderPath, file));
        } else {
            hashes.set(hash, file);
        }
    }
}
```

2. **Add IPC handler in main.js:**
```javascript
ipcMain.handle('files:deleteDuplicates', async (event, folderPath) => {
    if (!permissionsManager.isAllowed(folderPath)) {
        return { success: false, error: 'Not allowed' };
    }
    
    const result = await fileManager.deleteDuplicates(folderPath);
    logger.logAction('duplicates-deleted', result);
    return { success: true, ...result };
});
```

3. **Expose in preload.js:**
```javascript
deleteDuplicates: (folderPath) => 
    ipcRenderer.invoke('files:deleteDuplicates', folderPath),
```

4. **Add to chat.js handler:**
```javascript
if (message.includes('duplicate')) {
    const result = await window.petAPI.deleteDuplicates(folderPath);
    // Display results to user
}
```

### Add a New IPC Channel

**Template:**

1. **Main process (main.js):**
```javascript
ipcMain.handle('myFeature:action', async (event, data) => {
    try {
        const result = await myService.doSomething(data);
        logger.logAction('my-action', result);
        return { success: true, ...result };
    } catch (error) {
        logger.logError('myFeature:action', error);
        return { success: false, error: error.message };
    }
});
```

2. **Preload bridge (preload.js):**
```javascript
myFeatureAction: (data) => 
    ipcRenderer.invoke('myFeature:action', data),
```

3. **Use in renderer (chat.js):**
```javascript
const result = await window.petAPI.myFeatureAction(data);
if (result.success) {
    this.addMessage('assistant', 'Success! 🎉');
} else {
    this.addMessage('assistant', `Error: ${result.error}`);
}
```

---

## 🎨 Styling Guide

### Color Scheme

Main colors in `styles.css`:
- Primary: `#667eea` (purple/blue)
- Accent: `#764ba2` (darker purple)
- Text: `#333333`
- Light: `#f5f5f5`

### Animation Patterns

```css
/* Fade in */
@keyframes popIn {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
}

/* Slide */
@keyframes slideIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Usage */
animation: popIn 0.3s ease-out;
```

### Responsive Design

Current: Fixed width layout
- Pet area: Flexible
- Chat panel: 350px wide

To make responsive:
```css
@media (max-width: 800px) {
    .app-container {
        flex-direction: column;
    }
    
    .chat-panel {
        width: 100%;
        height: 300px;
    }
}
```

---

## 🔐 Security Best Practices

### IPC Safety

✅ **DO:**
- Validate all inputs
- Check permissions before file access
- Use `contextIsolation: true`
- Log security-relevant actions
- Return safe data only

❌ **DON'T:**
- Expose filesystem directly
- Trust user input
- Use `nodeIntegration: true`
- Execute user code
- Store secrets in renderer

### Path Validation

Always use `verifyPath()`:
```javascript
const safePath = this.verifyPath(folderPath, targetPath);
// Prevents directory traversal: ../../../etc/passwd
```

### API Key Safety

- Store in .env (never commit)
- Never log API keys
- Never send to renderer
- Validate before use

---

## 🧪 Testing

### Manual Testing Checklist

```
[ ] Pet animates smoothly
[ ] Chat responds with Claude
[ ] Folder selection works
[ ] File search finds files
[ ] File organization moves files
[ ] Permissions prevent access
[ ] History logs correctly
[ ] Settings persist
[ ] No errors in console (F12)
```

### Performance Testing

```javascript
// In renderer, measure frame rate
let lastTime = Date.now();
let frames = 0;

function checkFPS() {
    frames++;
    const now = Date.now();
    if (now - lastTime >= 1000) {
        console.log(`FPS: ${frames}`);
        frames = 0;
        lastTime = now;
    }
}

// Call in animation loop
```

Target: 60 FPS for smooth animation

---

## 📦 Dependencies

### Core

- **electron** - Desktop framework
- **@anthropic-ai/sdk** - Claude API
- **dotenv** - Configuration

### Why These?

- Electron: Best for cross-platform desktop
- Anthropic SDK: Official Claude integration
- dotenv: Standard for env config

### Adding Dependencies

```bash
npm install package-name
```

Update `package.json` automatically.

---

## 🚀 Build & Deploy

### Create Executable

```bash
npm run build
```

Creates:
- Windows: `.exe` installer
- macOS: `.dmg` installer
- Linux: AppImage

### Config for Electron Builder

In `package.json`:
```json
"build": {
    "appId": "com.aipetassistant.app",
    "files": [
        "main.js",
        "preload.js",
        "renderer/**/*",
        "backend/**/*",
        "package.json"
    ],
    "win": {
        "target": ["nsis", "portable"]
    }
}
```

---

## 🐛 Debugging

### Enable DevTools

Already enabled in `npm run dev` mode!

Press **F12** to open.

### Common Debug Techniques

```javascript
// Log to console
console.log('Debug:', value);

// Check object structure
console.dir(obj);

// Performance timing
console.time('operation');
// ... code ...
console.timeEnd('operation');

// Watch network requests
// F12 → Network tab
```

### View Logs

```bash
# See app logs
tail -f .action-history.json

# If error, check console
npm run dev 2>&1 | grep Error
```

---

## 📚 Code Style

### Naming Conventions

```javascript
// Classes - PascalCase
class FileManager { }

// Functions - camelCase
function getFileList() { }

// Constants - UPPER_CASE
const MAX_HISTORY = 50;

// Private methods - underscore prefix
_internalHelper() { }
```

### Comments

```javascript
// Use meaningful comments
// Bad: Add 1
// Good: Increment message count
count++;

// Document complex functions
/**
 * Searches for files matching query
 * @param {string} folderPath - Path to search in
 * @param {string} query - Search pattern
 * @returns {Array} Matching files
 */
async searchFiles(folderPath, query) {
    // Implementation
}
```

---

## 🎓 Resources for Learning

### Canvas Animation
- https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- https://github.com/topics/canvas-animation

### Electron Development
- https://www.electronjs.org/docs
- https://github.com/topics/electron-app

### Claude API
- https://docs.anthropic.com
- https://github.com/anthropics/anthropic-sdk-python

### Node.js
- https://nodejs.org/docs/
- https://github.com/nodejs/node

---

## 💡 Tips for Improvement

### Performance

1. **Optimize canvas drawing:**
   - Draw only what changed
   - Use requestAnimationFrame
   - Cache computed values

2. **Reduce memory:**
   - Limit conversation history
   - Clear old logs periodically
   - Limit file search results

3. **Speed up loading:**
   - Preload critical assets
   - Lazy load modals
   - Minimize animations on low-end devices

### Features to Add

- [ ] File deletion (with confirmation)
- [ ] Favorite folders
- [ ] Custom pet names
- [ ] Pet level/experience system
- [ ] Cloud backup
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Voice chat
- [ ] Pet voice sounds
- [ ] Screenshot saving

---

## 🤝 Contributing

Ideas for contribution:
1. Add new pets
2. Add new personalities
3. Improve animations
4. Add file operations
5. Improve error handling
6. Add tests
7. Improve documentation
8. Optimize performance

---

**Happy developing!** 🐾

Questions? Check the code comments or README.md
