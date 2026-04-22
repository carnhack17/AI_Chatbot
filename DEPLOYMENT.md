# 🚀 AI Pet Assistant - Deployment Guide

Guide for building and distributing your AI Pet Assistant.

---

## 📦 Building for Production

### Prerequisites

- Node.js installed
- npm dependencies installed (`npm install`)
- .env file configured with valid API key
- All code tested and working

### Create Executable

```bash
# Install build tools
npm install --save-dev electron-builder

# Build for your platform
npm run build
```

This creates installers in `./dist/` folder.

### Platform-Specific Builds

#### Windows

```bash
npm run build -- --win
```

Creates:
- `ai-pet-assistant Setup X.X.X.exe` - Installer
- `ai-pet-assistant X.X.X.exe` - Portable executable

#### macOS

```bash
npm run build -- --mac
```

Creates:
- `ai-pet-assistant-X.X.X.dmg` - Disk image
- `ai-pet-assistant-X.X.X.zip` - Zip archive

#### Linux

```bash
npm run build -- --linux
```

Creates:
- `ai-pet-assistant-X.X.X.AppImage` - Executable image
- `.deb` - Debian package

### Build All Platforms (Requires All OS)

```bash
npm run build -- --mac --win --linux
```

---

## 🔧 Configuration for Distribution

### Update Version

In `package.json`:
```json
{
    "version": "1.0.0",
    "name": "ai-pet-assistant",
    "description": "Your AI pet assistant for desktop"
}
```

### Customize Installer

Add to `package.json`:

```json
{
    "build": {
        "appId": "com.yourname.aipetassistant",
        "productName": "AI Pet Assistant",
        "directories": {
            "buildResources": "assets"
        },
        "files": [
            "main.js",
            "preload.js",
            "renderer/**/*",
            "backend/**/*",
            "package.json",
            "node_modules/**/*"
        ],
        "win": {
            "target": [
                {
                    "target": "nsis",
                    "arch": ["x64", "ia32"]
                },
                "portable"
            ],
            "certificateFile": null,
            "certificatePassword": null,
            "signingHashAlgorithms": ["sha256"],
            "sign": null
        },
        "nsis": {
            "oneClick": false,
            "allowToChangeInstallationDirectory": true,
            "createDesktopShortcut": true,
            "createStartMenuShortcut": true
        },
        "mac": {
            "target": ["dmg", "zip"],
            "category": "public.app-category.utilities"
        },
        "linux": {
            "target": ["AppImage", "deb"],
            "category": "Utility"
        }
    }
}
```

---

## 🔐 Security for Distribution

### API Key Management

**NEVER commit .env file!**

Users must:
1. Create their own `.env` file
2. Get Claude API key from https://console.anthropic.com
3. Add key to `.env`

Include instructions in README.

### Code Signing (Optional)

For professional distribution:

**Windows:**
```bash
# Requires code signing certificate
npm run build -- --win --sign ./certificate.pfx
```

**macOS:**
```bash
# Requires Apple Developer account
codesign --deep --force --verify --verbose --sign "Developer ID Application" dist/ai-pet-assistant.app
```

---

## 📝 Distribution Checklist

### Before Release

- [ ] Version bumped in package.json
- [ ] .env.example updated
- [ ] README reviewed
- [ ] All features tested
- [ ] No console errors
- [ ] No logged API keys
- [ ] CHANGELOG updated

### Testing Build

```bash
# Build for your OS
npm run build

# Test the installer/executable
# Windows: Run the .exe
# macOS: Open the .dmg and test
# Linux: Run the .AppImage
```

### File Size Optimization

Typical sizes:
- Windows: 150-200 MB
- macOS: 180-220 MB
- Linux: 140-180 MB

To reduce:
1. Remove DevTools code in production
2. Minify CSS/JS
3. Remove unused dependencies

---

## 📤 Distribution Methods

### Method 1: Direct Download

1. Build executable
2. Upload to GitHub Releases
3. Users download and run

**Best for:** Personal projects, small teams

**Steps:**
```bash
# Build
npm run build

# Create GitHub Release
# Upload dist/* files

# Users download and run directly
```

### Method 2: GitHub Releases (Automated)

Use `electron-updater` for automatic updates:

```bash
npm install electron-updater
```

In `main.js`:
```javascript
const { autoUpdater } = require('electron-updater');

app.on('ready', () => {
    autoUpdater.checkForUpdatesAndNotify();
});
```

### Method 3: Website Distribution

1. Create website
2. Host builds on server
3. Users download from website
4. Use CDN for faster downloads

Example structure:
```
yoursite.com/
├── downloads/
│   ├── windows/
│   │   ├── ai-pet-v1.0.0.exe
│   │   └── setup.exe
│   ├── mac/
│   │   └── ai-pet-v1.0.0.dmg
│   └── linux/
│       └── ai-pet-v1.0.0.AppImage
└── index.html
```

### Method 4: Package Managers

**Windows - Chocolatey:**
1. Create package specification
2. Submit to community
3. Users: `choco install ai-pet-assistant`

**macOS - Homebrew:**
1. Create formula
2. Submit to homebrew-cask
3. Users: `brew install --cask ai-pet-assistant`

**Linux - Snapcraft:**
1. Create snap.yaml
2. Build snap: `snapcraft`
3. Users: `snap install ai-pet-assistant`

---

## 📊 Release Documentation

### Create CHANGELOG

```markdown
# Changelog

## [1.0.0] - 2024-04-22

### Added
- Initial release
- Animated pet (cat, dog, fox)
- Claude AI chat integration
- Safe file management
- Permission system
- Action history logging

### Fixed
- (None yet)

### Security
- IPC sandboxing
- Path traversal protection
- API key in .env only

### Dependencies
- electron 27.0.0
- @anthropic-ai/sdk latest
- dotenv latest
```

### Create Release Notes

```markdown
# 🐾 AI Pet Assistant v1.0.0

Your new AI pet assistant for desktop is here!

## What's New

✨ Animated pet companion with 3 types (cat, dog, fox)
💬 Chat with Claude AI
📁 Safe file management system
🔒 User-controlled permissions
📋 Action history logging

## Installation

1. Download for your OS:
   - Windows: `ai-pet-assistant-setup-1.0.0.exe`
   - macOS: `ai-pet-assistant-1.0.0.dmg`
   - Linux: `ai-pet-assistant-1.0.0.AppImage`

2. Install and run
3. Get Claude API key from https://console.anthropic.com
4. Add key to `.env` file

## System Requirements

- Windows 7+ (64-bit)
- macOS 10.12+
- Ubuntu 18.04+ or equivalent Linux

## Known Issues

(None yet!)

## Support

- 📖 Check SETUP.md for installation help
- 🎮 See USAGE.md for features
- 🔧 Read DEVELOPMENT.md for customization

Enjoy your new pet! 🐾
```

---

## 🔄 Update Process

### Creating Updates

1. Make changes to code
2. Test thoroughly
3. Bump version in package.json
4. Build new executable
5. Create GitHub Release
6. Users download/auto-update

### Version Numbers

Follow semantic versioning: X.Y.Z

- **X (Major):** Breaking changes
- **Y (Minor):** New features, backward compatible
- **Z (Patch):** Bug fixes

Examples:
- `1.0.0` - First release
- `1.1.0` - Added new pet type
- `1.1.1` - Fixed animation bug
- `2.0.0` - Completely redesigned UI

### Auto-Update Setup

Use `electron-updater`:

```javascript
const { autoUpdater } = require('electron-updater');

autoUpdater.checkForUpdatesAndNotify();

// or for manual control:
autoUpdater.on('update-available', () => {
    // Notify user
});

autoUpdater.downloadUpdate();
autoUpdater.quitAndInstall();
```

---

## 📈 Analytics & Feedback

### Optional: Track Usage

Add analytics (e.g., Sentry, Posthog):

```javascript
const Sentry = require("@sentry/electron");

Sentry.init({
    dsn: "your-sentry-dsn"
});
```

**Important:** Only with user consent!

### Crash Reporting

```javascript
Sentry.captureException(error);
```

### User Feedback

1. Add feedback button in app
2. Email feedback to you
3. GitHub Issues for bugs
4. Discord for discussion

---

## 💰 Monetization (Optional)

### Free + Donations

Keep free, add:
```html
<button>❤️ Support Development</button>
```

Link to Ko-fi, Patreon, etc.

### Free Trial + Paid

Offer basic version free, premium features paid.

### Pricing Ideas

- One-time: $9.99
- Subscription: $2.99/month
- Lifetime: $29.99

### Implementation

```javascript
// Check license key
function validateLicense(key) {
    // API call to verify
    // Set localStorage if valid
}
```

---

## 🌍 Localization (i18n)

### Add Multi-Language Support

1. Install i18n library:
```bash
npm install i18next
```

2. Create language files:
```
locales/
├── en.json
├── fr.json
├── es.json
└── de.json
```

3. Use in app:
```javascript
import i18n from 'i18next';

i18n.t('hello') // "Hello"
```

---

## 📱 Distribution Timeline

### Week 1-2: Testing
- Build executables
- Test on multiple machines
- Fix bugs

### Week 3: Prepare Release
- Write changelog
- Create documentation
- Prepare marketing

### Week 4: Launch
- Create GitHub Release
- Announce on social media
- Gather feedback

### Week 5+: Iteration
- Fix reported bugs
- Release patches
- Plan next features

---

## ✅ Post-Launch Checklist

- [ ] Published on GitHub
- [ ] Website created (optional)
- [ ] Documentation complete
- [ ] Users can install easily
- [ ] Support system ready
- [ ] Feedback mechanism in place
- [ ] Analytics running (optional)
- [ ] Update system working

---

## 🎯 Success Metrics

Track:
- Downloads per week
- Active users
- Crash reports
- User feedback/reviews
- Feature requests

Use metrics to guide future development.

---

## 🚀 Next Steps

### Short Term
1. Fix any reported bugs
2. Polish UI/UX based on feedback
3. Add requested features

### Medium Term
1. Add auto-updates
2. Cross-platform testing
3. Performance optimization

### Long Term
1. Mobile version?
2. Web version?
3. Monetization?
4. Enterprise version?

---

**Ready to release?** Follow the checklist above! 🚀

Questions? Check README.md or DEVELOPMENT.md
