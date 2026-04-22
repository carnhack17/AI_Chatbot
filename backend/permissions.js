const fs = require('fs');
const path = require('path');

class PermissionsManager {
  constructor(logger) {
    this.logger = logger;
    this.configFile = path.join(__dirname, '../.permissions.json');
    this.allowedFolders = this.loadPermissions();
  }

  loadPermissions() {
    try {
      if (fs.existsSync(this.configFile)) {
        const data = fs.readFileSync(this.configFile, 'utf8');
        return JSON.parse(data) || [];
      }
    } catch (error) {
      this.logger.logError('loadPermissions', error);
    }
    return [];
  }

  savePermissions() {
    try {
      fs.writeFileSync(this.configFile, JSON.stringify(this.allowedFolders, null, 2));
    } catch (error) {
      this.logger.logError('savePermissions', error);
    }
  }

  isAllowed(folderPath) {
    return this.allowedFolders.includes(folderPath);
  }

  addAllowedFolder(folderPath) {
    if (!this.allowedFolders.includes(folderPath)) {
      this.allowedFolders.push(folderPath);
      this.savePermissions();
    }
  }

  removeAllowedFolder(folderPath) {
    this.allowedFolders = this.allowedFolders.filter(f => f !== folderPath);
    this.savePermissions();
  }

  getAllowedFolders() {
    return this.allowedFolders;
  }

  clearAllPermissions() {
    this.allowedFolders = [];
    this.savePermissions();
  }
}

module.exports = PermissionsManager;
