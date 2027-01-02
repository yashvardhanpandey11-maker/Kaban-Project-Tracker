const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

function getTasksFilePath() {
    if (app && app.isPackaged) {
        return path.join(path.dirname(app.getPath('exe')), 'tasks.json');
    }
    return path.join(__dirname, 'tasks.json');
}

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 900,
        minHeight: 600,
        title: 'Kanban Project Manager',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false // disabled sandbox to allow fs in main (handling file logic in main)
        },
        icon: path.join(__dirname, 'assets/icon.ico')
    });

    win.loadFile('index.html');
}

if (app && app.whenReady) {
    app.whenReady().then(() => {
        createWindow();

        app.on('activate', () => {
            if (BrowserWindow.getAllWindows().length === 0) createWindow();
        });
    });

    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') app.quit();
    });

    // File persistence IPC - only register when app is running
    ipcMain.handle('read-tasks', async () => {
        try {
            const data = await fs.readFile(getTasksFilePath(), 'utf8');
            return JSON.parse(data);
        } catch (err) {
            return [];
        }
    });

    ipcMain.handle('save-tasks', async (event, tasks) => {
        await fs.writeFile(getTasksFilePath(), JSON.stringify(tasks, null, 2), 'utf8');
    });

    // IPC handlers for native features
    ipcMain.handle('app-version', () => app.getVersion());
    ipcMain.handle('show-save-dialog', async (event, options) => {
        const { dialog } = require('electron');
        return dialog.showSaveDialog(options);
    });
}