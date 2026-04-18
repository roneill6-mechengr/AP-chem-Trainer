// electron/main.cjs
const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

const isDev = !app.isPackaged;
let splashWindow = null;
let mainWindow = null;

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 400,
    height: 280,
    frame: false,
    transparent: false,
    alwaysOnTop: true,
    resizable: false,
    movable: false,
    center: true,
    backgroundColor: "#0A1628",
  });

  splashWindow.loadFile(path.join(__dirname, "splash.html"));
}

function createWindow() {
  const startTime = Date.now();

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    show: false,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: "#0A1628",
    title: "AP Chem Trainer",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "allow" };
  });

  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
  } else {
    mainWindow.loadFile(path.join(__dirname, "..", "dist", "index.html"));  }

  // Main window ready — show it (after minimum 1.2s delay) and close splash
  mainWindow.once("ready-to-show", () => {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, 1200 - elapsed);
    setTimeout(() => {
      mainWindow.show();
      if (splashWindow) {
        splashWindow.close();
        splashWindow = null;
      }
    }, remaining);
  });

  // Safety net: if main window somehow never signals ready, force-show after 10s
  setTimeout(() => {
    if (splashWindow) {
      splashWindow.close();
      splashWindow = null;
      if (mainWindow) mainWindow.show();
    }
  }, 10000);
}

Menu.setApplicationMenu(null);

app.whenReady().then(() => {
  createSplashWindow();
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});