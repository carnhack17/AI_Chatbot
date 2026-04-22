const { contextBridge, ipcRenderer } = require('electron');

// Expose only safe APIs to renderer process
contextBridge.exposeInMainWorld('petAPI', {
  // Chat
  sendMessage: (message) => ipcRenderer.invoke('chat:send', message),

  // File Management
  selectFolder: () => ipcRenderer.invoke('files:selectFolder'),
  listFiles: (folderPath) => ipcRenderer.invoke('files:list', folderPath),
  searchFiles: (folderPath, query) => ipcRenderer.invoke('files:search', folderPath, query),

  // Permissions
  getAllowedFolders: () => ipcRenderer.invoke('permissions:getAllowed'),
  revokeFolder: (folderPath) => ipcRenderer.invoke('permissions:revokeFolder', folderPath),

  // Logging/History
  getActionHistory: (limit) => ipcRenderer.invoke('logger:getHistory', limit)
});
