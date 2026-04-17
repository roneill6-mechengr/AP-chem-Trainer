// electron/main.cjs
// This is the Electron "main process" — it creates the desktop window.
// It loads the Vite dev server during `npm start`, or the built files in production.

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
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    show: false,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: "#0B1220",
    title: "AP Chem Trainer",
    autoHideMenuBar: true, // hide the default File/Edit/... menu for a cleaner look
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      // localStorage is enabled by default in Electron's renderer, which is how we persist progress
    },
  });

  // Open external links (http/https) in the user's real browser, not inside the app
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
    mainWindow.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
    if (splashWindow) {
      splashWindow.close();
      splashWindow = null;
    }
  });
}

// Remove the default application menu entirely (optional — comment out if you want it back)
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
