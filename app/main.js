const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1300,
        height: 750,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        },
        icon: 'icon.ico' // اختياري: ضع أيقونة لو عندك
    });

    win.loadFile('index.html');
    win.setMenuBarVisibility(false); // يخفي القوائم العلوية
}

app.whenReady().then(createWindow);