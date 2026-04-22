const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
require('dotenv').config();

const FileManager = require('./backend/fileManager');
const AIService = require('./backend/aiService');
const Logger = require('./backend/logger');
const PermissionsManager = require('./backend/permissions');

let mainWindow;
let fileManager;
let aiService;
let logger;
let permissionsManager;

// Initialize backend services
function initializeServices() {
  logger = new Logger();
  permissionsManager = new PermissionsManager(logger);
  fileManager = new FileManager(permissionsManager, logger);
  aiService = new AIService(process.env.ANTHROPIC_API_KEY, logger);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false
    },
    icon: path.join(__dirname, 'assets/icon.png')
  });

  mainWindow.loadFile('renderer/index.html');

  // Dev tools
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// IPC: Get pet chat response
ipcMain.handle('chat:send', async (event, userMessage) => {
  try {
    const response = await aiService.getChatResponse(userMessage);
    logger.logAction('chat', { message: userMessage, response });
    return response;
  } catch (error) {
    logger.logError('chat:send', error);
    return 'Oops! I encountered an error. Try again!';
  }
});

// IPC: Select folder for file access
ipcMain.handle('files:selectFolder', async (event) => {
  try {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openDirectory'],
      title: 'Select a folder for your pet to access'
    });

    if (!result.canceled && result.filePaths.length > 0) {
      const folderPath = result.filePaths[0];
      permissionsManager.addAllowedFolder(folderPath);
      logger.logAction('folder-selected', { path: folderPath });
      return { success: true, path: folderPath };
    }
    return { success: false, path: null };
  } catch (error) {
    logger.logError('files:selectFolder', error);
    return { success: false, error: error.message };
  }
});

// IPC: List files in allowed folder
ipcMain.handle('files:list', async (event, folderPath) => {
  try {
    if (!permissionsManager.isAllowed(folderPath)) {
      return { success: false, error: 'Folder access not permitted' };
    }

    const files = await fileManager.listFiles(folderPath);
    logger.logAction('files-listed', { path: folderPath, count: files.length });
    return { success: true, files };
  } catch (error) {
    logger.logError('files:list', error);
    return { success: false, error: error.message };
  }
});

// IPC: Search files
ipcMain.handle('files:search', async (event, folderPath, query) => {
  try {
    if (!permissionsManager.isAllowed(folderPath)) {
      return { success: false, error: 'Folder access not permitted' };
    }

    const results = await fileManager.searchFiles(folderPath, query);
    logger.logAction('files-searched', { path: folderPath, query, count: results.length });
    return { success: true, results };
  } catch (error) {
    logger.logError('files:search', error);
    return { success: false, error: error.message };
  }
});

// IPC: Get allowed folders
ipcMain.handle('permissions:getAllowed', async (event) => {
  return permissionsManager.getAllowedFolders();
});

// IPC: Get action history
ipcMain.handle('logger:getHistory', async (event, limit = 50) => {
  return logger.getHistory(limit);
});

// IPC: Revoke folder permission
ipcMain.handle('permissions:revokeFolder', async (event, folderPath) => {
  try {
    permissionsManager.removeAllowedFolder(folderPath);
    logger.logAction('folder-revoked', { path: folderPath });
    return { success: true };
  } catch (error) {
    logger.logError('permissions:revokeFolder', error);
    return { success: false, error: error.message };
  }
});

app.on('ready', () => {
  initializeServices();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});
