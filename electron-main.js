const { app, BrowserWindow, session } = require('electron');
const path = require('path');

const LIVE_URL = 'https://alline-os.pages.dev';

function createWindow() {
  session.defaultSession.webRequest.onHeadersReceived((details, cb) => {
    const h = Object.assign({}, details.responseHeaders);
    delete h['x-frame-options'];
    delete h['X-Frame-Options'];
    delete h['content-security-policy'];
    delete h['Content-Security-Policy'];
    cb({ responseHeaders: h });
  });

  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    webPreferences: { contextIsolation: true }
  });

  win.loadURL(LIVE_URL).catch(() => {
    win.loadFile(path.join(__dirname, 'index.html'));
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});