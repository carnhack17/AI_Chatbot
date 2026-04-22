# 🐾 AI Pet Desktop Assistant

A charming desktop application featuring an animated AI pet that helps you manage your files, chat with AI, and have fun! Built with Electron, Node.js, and OpenAI API.

## ✨ Features

### 🐱 Animated Pet Character
- **Three pet types**: Cat 🐱, Dog 🐕, Fox 🦊
- **Multiple states**: Idle, walking, sleeping, happy, thinking
- **Interactive**: Follows mouse, reacts to clicks, shows expressions
- **Personality**: Different chat personalities (fun, coach, business, dev)

### 💬 AI-Powered Chat
- Integration with Claude API (Anthropic)
- Context-aware responses with longer reasoning
- Conversation history management
- Natural language understanding for file operations
- Supports Claude Opus for advanced reasoning

### 📂 Safe File Management
- User-controlled folder permissions
- File listing and search
- Auto-organize files by type
- Action logging for security
- Path traversal protection

### 🔒 Security & Privacy
- Explicit folder selection only
- No system-wide file access
- IPC sandboxing
- Action history tracking
- Permission management UI

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- npm
- Claude API key (from [console.anthropic.com](https://console.anthropic.com))

### Installation

```bash
# Clone or create the project
cd ai-pet-assistant

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Add your Claude API key to .env
```

### Configuration

Edit `.env`:
```
ANTHROPIC_API_KEY=your_claude_api_key_here
PET_PERSONALITY=fun  # fun, coach, business, or dev
NODE_ENV=development
```

Get your API key from: https://console.anthropic.com/account/keys

### Running

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 📁 Project Structure

```
ai-pet-assistant/
├── main.js                 # Electron main process
├── preload.js             # IPC bridge (security)
├── package.json
├── .env.example
│
├── renderer/              # Frontend
│   ├── index.html         # UI
│   ├── styles.css         # Styling
│   ├── pet.js            # Pet animation logic
│   ├── chat.js           # Chat interface
│   └── permissions.js    # Permissions & settings
│
├── backend/              # Backend services
│   ├── fileManager.js    # File operations
│   ├── aiService.js      # OpenAI integration
│   ├── logger.js         # Action logging
│   └── permissions.js    # Permission system
│
└── assets/              # Images, icons
    └── pet-sprites/
```

## 🎮 Usage

### Chatting with Your Pet
1. Type a message in the chat input
2. Your pet will respond with AI-powered answers
3. The pet will show emotions and animations based on the conversation

### File Management
Use natural language commands:
- **Search**: "Find my PDFs" / "Cherche mes images"
- **Organize**: "Range mes fichiers" / "Organize by type"
- **List**: "Show files" / "Liste tout"

### Permissions
1. Click 🔒 icon to open Permissions
2. Click "+ Add Folder" to select a folder your pet can access
3. Your pet can only access approved folders
4. Revoke access anytime with the "Revoke" button

### Settings
1. Click ⚙️ icon for Settings
2. Change pet personality (Fun, Coach, Business, Dev)
3. Change pet type (Cat, Dog, Fox)
4. Settings are saved automatically

### History
Click 📋 icon to see all actions your pet has performed with timestamps.

## 🛡️ Security Features

### Permission System
- Explicit folder selection using native file picker
- Stored in `.permissions.json`
- No access to system files
- Path traversal detection

### Logging
- All actions logged to `.action-history.json`
- Timestamps for audit trail
- Success/error tracking
- User can view and manage history

### IPC Sandboxing
- Context isolation enabled
- Node integration disabled
- Preload script for safe API exposure
- No remote module access

## 🎨 Customization

### Pet Personalities

Edit `backend/aiService.js` to customize personalities:
```javascript
this.personalities = {
  fun: "Your pet is playful and witty...",
  coach: "Your pet is motivational...",
  business: "Your pet is professional...",
  dev: "Your pet understands code..."
}
```

### Pet Appearance

Modify `renderer/pet.js` drawing functions:
- `drawCat()`, `drawDog()`, `drawFox()`
- Colors, proportions, animations
- Eyes, tail, expressions

### Conversation History

Configure in `backend/aiService.js`:
```javascript
// Keep last 10 messages for context
if (this.conversationHistory.length > 10) {
  this.conversationHistory = this.conversationHistory.slice(-10);
}
```

## 📊 Action History

All actions are logged with:
- Timestamp
- Action type
- Status (success/error)
- Relevant data

Example:
```json
{
  "timestamp": "2024-04-22T10:30:45.123Z",
  "action": "files-searched",
  "data": {
    "path": "/Users/nate/Documents",
    "query": "pdf",
    "count": 5
  },
  "status": "success"
}
```

## 🤝 Contributing

This is a personal project, but feel free to:
- Add more pet types
- Create new personalities
- Improve animations
- Add more file operations

## 📝 License

MIT - Use freely!

## 🎓 Portfolio Value

This project demonstrates:
- ✅ Electron desktop app development
- ✅ IPC and process communication
- ✅ Security best practices (sandboxing, permissions)
- ✅ API integration (OpenAI)
- ✅ File system operations safely
- ✅ Canvas animations
- ✅ Logging and audit trails
- ✅ User permission management
- ✅ Error handling and edge cases
- ✅ Professional UI/UX

Perfect for showcasing full-stack desktop development skills!

## 🐛 Troubleshooting

### "I need your Claude API key!"
Set `ANTHROPIC_API_KEY` in `.env` file with a valid Claude API key from [console.anthropic.com](https://console.anthropic.com/account/keys).

### Pet doesn't animate
Check browser console (F12) for errors. Ensure canvas element exists.

### Files not found
Make sure you've selected a folder with the 🔒 button first.

### No folder access
Click 🔒 → "+ Add Folder" to give your pet access.

## 📧 Support

Issues? Check:
1. Console logs (F12 in dev mode)
2. Action history (📋 button)
3. `.env` configuration
4. Folder permissions (🔒 button)

---

**Made with ❤️ for your desktop** 🐾
