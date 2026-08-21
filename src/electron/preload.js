const { contextBridge, ipcRenderer } = require('electron');

// Expose limited IPC API to renderer
contextBridge.exposeInMainWorld('electronAPI', {
  export: (data, filename) => ipcRenderer.invoke('export-data', data, filename),
  getVersion: () => ipcRenderer.invoke('get-app-version'),
  getAppPath: () => ipcRenderer.invoke('get-app-path')
});

// Expose app info
contextBridge.exposeInMainWorld('APP_INFO', {
  isElectron: true,
  platform: process.platform,
  version: '1.0.0'
});
