const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    getVersion: () => ipcRenderer.invoke('app-version'),
    saveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options)
});