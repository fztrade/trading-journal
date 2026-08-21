# Trading Journal Desktop & Mobile Migration Guide

## 📋 Overview

This guide explains the architecture and migration setup for converting your HTML trading journal into desktop (Electron) and mobile (Capacitor) apps while maintaining a single codebase.

## 🏗️ Project Structure

```
trading-journal/
├── index.html              # Main HTML (works for web, Electron, Capacitor)
├── src/
│   ├── main.js            # Entry point - initializes app
│   ├── styles.css         # Extracted from <style> tag
│   ├── electron/
│   │   ├── main.js        # Electron main process
│   │   └── preload.js     # Electron security layer
│   └── services/
│       ├── config.js      # Environment & Firebase config
│       ├── storage.js     # localStorage abstraction
│       ├── trades.js      # Trade CRUD operations
│       ├── firebase.js    # Firebase auth & sync (TODO)
│       └── charts.js      # Chart.js wrapper (TODO)
├── capacitor.config.json  # Mobile app config
├── package.json           # Dependencies & scripts
└── MIGRATION_GUIDE.md     # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Xcode (for iOS) - optional
- Android Studio (for Android) - optional

### 1. Web Version (Current)

```bash
# Install dependencies
npm install

# Run in browser
npm run start:web
# Open: http://localhost:3000
```

### 2. Desktop Version (Electron)

```bash
# Install Electron
npm install --save-dev electron electron-is-dev

# Run desktop app
npm start

# Build installers
npm run build:electron
# Creates: dist/FZ*.exe (Windows), dist/FZ*.dmg (Mac), dist/FZ*.AppImage (Linux)
```

### 3. Mobile Version (Capacitor + iOS/Android)

```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android

# Initialize (if not done)
npx cap init trading-journal com.fztrade.journal

# Add platforms
npx cap add ios
npx cap add android

# Copy web app to mobile platforms
npx cap sync

# Open in Xcode (iOS)
npm run cap:open:ios
# Then: Product > Build > Run

# Open in Android Studio (Android)
npm run cap:open:android
# Then: Run > Run 'app'
```

## 🔧 Key Services

### Storage Service (`src/services/storage.js`)

Abstracts localStorage for both web and native apps.

```javascript
import { save, load } from './services/storage.js';

// Save data
save('trades', tradesArray);

// Load data
const trades = load('trades', []);
```

**Features:**
- Per-user isolation in Firebase mode
- Automatic namespacing
- Error handling
- Cross-platform compatibility

### Trades Service (`src/services/trades.js`)

Manages trade CRUD and statistics.

```javascript
import { addTrade, getTrades, calculateStats } from './services/trades.js';

const newTrade = addTrade({
  symbol: 'EURUSD',
  side: 'Long',
  pnl: 250
});

const stats = calculateStats();
console.log(stats.winRate); // e.g., 65.5
```

### Config Service (`src/services/config.js`)

Manages environment-specific settings.

```javascript
import { getFirebaseConfig, setFirebaseConfig } from './services/config.js';

const config = getFirebaseConfig();
if (!config.apiKey) {
  // Firebase not configured
  showSetupScreen();
}
```

## 📱 Native Features (To Implement)

### Camera (Notebook Screenshots)

```javascript
import { Camera, CameraResultType } from '@capacitor/camera';

const takeScreenshot = async () => {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: false,
    resultType: CameraResultType.Base64
  });
  
  // Store in Firebase Storage or localStorage
  saveNotebookImage(image.base64String);
};
```

### Local Notifications (Trade Alerts)

```javascript
import { LocalNotifications } from '@capacitor/local-notifications';

const notifyNewTrade = async (trade) => {
  await LocalNotifications.schedule({
    notifications: [{
      title: `Trade: ${trade.symbol}`,
      body: `${trade.side} - P&L: $${trade.pnl}`,
      id: 1
    }]
  });
};
```

### File System (Data Export)

```javascript
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

const exportData = async (data) => {
  await Filesystem.writeFile({
    path: 'trading-journal-backup.json',
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
};
```

## 🔐 Security Checklist

- ✅ Electron: `contextIsolation: true`, `sandbox: true`
- ✅ Electron: Preload script for IPC
- ✅ Storage: Per-user key namespacing
- ✅ Firebase: Security rules enforced server-side
- ❌ Images: Need cloud storage (Firebase Storage or Supabase)
- ❌ API keys: Move to backend or environment variables

## 🚨 Migration Roadmap

| Phase | Status | Task |
|-------|--------|------|
| Phase 0 | ✅ | Extract CSS/JS, create services |
| Phase 1 | ⏳ | Set up Electron build & packaging |
| Phase 2 | ⏳ | Set up Capacitor for iOS/Android |
| Phase 3 | ⏳ | Implement Firebase Firestore sync |
| Phase 4 | ⏳ | Add native plugins (Camera, Notifications) |
| Phase 5 | ⏳ | Test on real devices |
| Phase 6 | ⏳ | Sign & submit to App Store/Play Store |

## 🐛 Common Issues

### Issue: "Cannot find module 'electron'"
**Solution:** `npm install --save-dev electron`

### Issue: Capacitor sync fails
**Solution:** `rm -rf ios android && npx cap add ios android && npx cap sync`

### Issue: localhost:3000 not accessible from Electron
**Solution:** Ensure `npm run start:web` is running before `npm start`

### Issue: Image uploads not working
**Solution:** Set up Firebase Storage or use base64 encoding (limited)

## 📚 Resources

- [Electron Docs](https://www.electronjs.org/docs)
- [Capacitor Docs](https://capacitorjs.com/docs)
- [Firebase Web SDK](https://firebase.google.com/docs/web)
- [Chart.js Docs](https://www.chartjs.org/)

## ✅ Next Steps

1. **Test web version:** `npm run start:web`
2. **Test Electron:** `npm start`
3. **Build desktop:** `npm run build:electron`
4. **Set up Capacitor:** Follow mobile section above
5. **Configure Firebase:** Update credentials in config.js
6. **Deploy:** Package for stores or distribute as standalone

---

**Need help?** Check the services in `src/services/` for implementation examples.
