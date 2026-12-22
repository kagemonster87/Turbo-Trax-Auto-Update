// Auto updates from GitHub Releases. Downloads in the background and installs
// when the game is closed, so a race is never interrupted.
const { app } = require('electron');
const fs = require('fs');
const path = require('path');

function log(level, message) {
  const line = `${new Date().toISOString()} ${level} ${message}\n`;
  console.log(line.trim());
  try { fs.appendFileSync(path.join(app.getPath('userData'), 'updater.log'), line); } catch {}
}

function unsupportedReason() {
  if (!app.isPackaged) return 'not a packaged build';
  if (process.env.PORTABLE_EXECUTABLE_DIR) return 'portable exe cannot update itself';
  if (process.platform === 'linux' && !process.env.APPIMAGE) return 'not running as an AppImage';
  return null;
}

exports.start = () => {
  app.whenReady().then(() => {
    if (!app.hasSingleInstanceLock()) return; // a second copy that is about to quit
    const reason = unsupportedReason();
    if (reason) return log('info', `updates off: ${reason}`);
    const { autoUpdater } = require('electron-updater');
    autoUpdater.logger = {
      info: (m) => log('info', m),
      warn: (m) => log('warn', m),
      error: (m) => log('error', m),
    };
    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = true;
    autoUpdater.on('error', (e) => log('error', e.message)); // offline etc: keep playing
    autoUpdater.checkForUpdates()
      .then((r) => r && r.downloadPromise)
      .catch((e) => log('error', e.message));
  }).catch((e) => log('error', e.message));
};
