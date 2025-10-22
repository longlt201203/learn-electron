const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const nativeAPI = require("./native/nativeAPI");

function registerIpcHandlers() {
  Object.entries(nativeAPI).forEach(([name, handler]) =>
    ipcMain.handle(name, handler)
  );
}

function createWindow() {
  const win = new BrowserWindow({
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile(path.join(__dirname, "index.html"));
  win.maximize();
}

async function main() {
  await app.whenReady();
  registerIpcHandlers();
  createWindow();
}

main();
