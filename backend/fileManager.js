const fs = require('fs').promises;
const path = require('path');
const config = require('./config');

class FileManager {
  constructor(permissionsManager, logger) {
    this.permissionsManager = permissionsManager;
    this.logger = logger;
  }

  // Verify path is within allowed folder
  verifyPath(folderPath, targetPath) {
    if (!this.permissionsManager.isAllowed(folderPath)) {
      throw new Error('Folder access not permitted');
    }

    const normalized = path.normalize(targetPath);
    const resolvedFolder = path.resolve(folderPath);
    const resolvedPath = path.resolve(normalized);

    if (!resolvedPath.startsWith(resolvedFolder)) {
      throw new Error('Path traversal detected');
    }

    return resolvedPath;
  }

  async listFiles(folderPath, limit = config.files.maxFileListItems) {
    try {
      if (!this.permissionsManager.isAllowed(folderPath)) {
        throw new Error('Folder access not permitted');
      }

      const files = await fs.readdir(folderPath, { withFileTypes: true });

      const fileList = await Promise.all(
        files.slice(0, limit).map(async (file) => {
          try {
            const stats = await fs.stat(path.join(folderPath, file.name));
            const ext = path.extname(file.name).toLowerCase();
            const category = config.getCategoryForFile(file.name);

            return {
              name: file.name,
              type: file.isDirectory() ? 'folder' : 'file',
              size: stats.size,
              sizeFormatted: this.formatBytes(stats.size),
              modified: stats.mtime.toISOString(),
              category: category
            };
          } catch (error) {
            return null;
          }
        })
      );

      return fileList.filter(f => f !== null);
    } catch (error) {
      this.logger.logError('listFiles', error);
      throw error;
    }
  }

  async searchFiles(folderPath, query, limit = config.files.maxSearchResults) {
    try {
      if (!this.permissionsManager.isAllowed(folderPath)) {
        throw new Error('Folder access not permitted');
      }

      const results = [];
      const searchRegex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');

      const searchDir = async (dir, depth = 0) => {
        // Limit search depth to prevent excessive recursion
        if (depth > 5 || results.length >= limit) return;

        try {
          const files = await fs.readdir(dir, { withFileTypes: true });

          for (const file of files) {
            if (results.length >= limit) break;

            const fullPath = path.join(dir, file.name);

            if (searchRegex.test(file.name)) {
              const stats = await fs.stat(fullPath);
              results.push({
                name: file.name,
                path: fullPath,
                type: file.isDirectory() ? 'folder' : 'file',
                size: stats.size,
                sizeFormatted: this.formatBytes(stats.size),
                category: config.getCategoryForFile(file.name)
              });
            }

            if (file.isDirectory() && results.length < limit) {
              try {
                await searchDir(fullPath, depth + 1);
              } catch (e) {
                // Skip directories we can't access
              }
            }
          }
        } catch (error) {
          // Skip inaccessible directories
        }
      };

      await searchDir(folderPath);
      return results;
    } catch (error) {
      this.logger.logError('searchFiles', error);
      throw error;
    }
  }

  async getFileStats(folderPath, filename) {
    try {
      const filePath = this.verifyPath(folderPath, path.join(folderPath, filename));
      const stats = await fs.stat(filePath);

      return {
        name: filename,
        path: filePath,
        size: stats.size,
        sizeFormatted: this.formatBytes(stats.size),
        created: stats.birthtime.toISOString(),
        modified: stats.mtime.toISOString(),
        accessed: stats.atime.toISOString(),
        isDirectory: stats.isDirectory(),
        isFile: stats.isFile(),
        permissions: stats.mode.toString(8)
      };
    } catch (error) {
      this.logger.logError('getFileStats', error);
      throw error;
    }
  }

  async renameFile(folderPath, oldName, newName) {
    try {
      const oldPath = this.verifyPath(folderPath, path.join(folderPath, oldName));
      const newPath = this.verifyPath(folderPath, path.join(folderPath, newName));

      // Check if new name already exists
      try {
        await fs.stat(newPath);
        throw new Error(`File or folder "${newName}" already exists`);
      } catch (e) {
        if (!e.message.includes('already exists') && e.code !== 'ENOENT') {
          throw e;
        }
      }

      await fs.rename(oldPath, newPath);
      this.logger.logAction('file-renamed', { oldName, newName, folderPath });
      return { success: true, message: `Renamed to ${newName}` };
    } catch (error) {
      this.logger.logError('renameFile', error);
      throw error;
    }
  }

  async deleteFile(folderPath, filename) {
    try {
      const filePath = this.verifyPath(folderPath, path.join(folderPath, filename));
      const stats = await fs.stat(filePath);

      if (stats.isDirectory()) {
        await fs.rm(filePath, { recursive: true, force: true });
      } else {
        await fs.unlink(filePath);
      }

      this.logger.logAction('file-deleted', { name: filename, wasDirectory: stats.isDirectory() });
      return { success: true, message: `Deleted ${filename}` };
    } catch (error) {
      this.logger.logError('deleteFile', error);
      throw error;
    }
  }

  async createFolder(folderPath, folderName) {
    try {
      const newPath = this.verifyPath(folderPath, path.join(folderPath, folderName));

      await fs.mkdir(newPath, { recursive: true });
      this.logger.logAction('folder-created', { name: folderName, path: newPath });
      return { success: true, message: `Created folder "${folderName}"` };
    } catch (error) {
      this.logger.logError('createFolder', error);
      throw error;
    }
  }

  async duplicateFile(folderPath, filename) {
    try {
      const srcPath = this.verifyPath(folderPath, path.join(folderPath, filename));
      const ext = path.extname(filename);
      const nameWithoutExt = path.basename(filename, ext);
      const newName = `${nameWithoutExt} (copy)${ext}`;
      const destPath = this.verifyPath(folderPath, path.join(folderPath, newName));

      await fs.copyFile(srcPath, destPath);
      this.logger.logAction('file-duplicated', { original: filename, copy: newName });
      return { success: true, message: `Duplicated as "${newName}"` };
    } catch (error) {
      this.logger.logError('duplicateFile', error);
      throw error;
    }
  }

  async organizeByType(folderPath) {
    try {
      if (!this.permissionsManager.isAllowed(folderPath)) {
        throw new Error('Folder access not permitted');
      }

      const files = await fs.readdir(folderPath, { withFileTypes: true });
      const categories = config.getFileCategories();
      const movedCount = {};

      for (const [categoryName, extensions] of Object.entries(categories)) {
        movedCount[categoryName] = 0;
        const folderFullPath = path.join(folderPath, categoryName);

        try {
          await fs.mkdir(folderFullPath, { recursive: true });
        } catch (e) {
          // Folder might already exist
        }

        for (const file of files) {
          if (file.isDirectory()) continue;

          const ext = path.extname(file.name).toLowerCase();
          if (extensions.includes(ext)) {
            const fromPath = path.join(folderPath, file.name);
            const toPath = path.join(folderFullPath, file.name);

            // Skip if file already exists in destination
            try {
              await fs.stat(toPath);
              continue;
            } catch (e) {
              // File doesn't exist, proceed
            }

            try {
              await fs.rename(fromPath, toPath);
              movedCount[categoryName]++;
            } catch (e) {
              // Skip files that can't be moved
            }
          }
        }
      }

      this.logger.logAction('files-organized', { path: folderPath, movedCount });
      return { success: true, movedCount, message: 'Files organized by type!' };
    } catch (error) {
      this.logger.logError('organizeByType', error);
      throw error;
    }
  }

  async organizeByDate(folderPath) {
    try {
      if (!this.permissionsManager.isAllowed(folderPath)) {
        throw new Error('Folder access not permitted');
      }

      const files = await fs.readdir(folderPath, { withFileTypes: true });
      const movedCount = {};

      for (const file of files) {
        if (file.isDirectory()) continue;

        const filePath = path.join(folderPath, file.name);
        const stats = await fs.stat(filePath);
        const date = new Date(stats.mtime);
        const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        const folderFullPath = path.join(folderPath, yearMonth);

        try {
          await fs.mkdir(folderFullPath, { recursive: true });
        } catch (e) {
          // Folder might already exist
        }

        const toPath = path.join(folderFullPath, file.name);

        try {
          await fs.stat(toPath);
          continue;
        } catch (e) {
          // File doesn't exist, proceed
        }

        try {
          await fs.rename(filePath, toPath);
          movedCount[yearMonth] = (movedCount[yearMonth] || 0) + 1;
        } catch (e) {
          // Skip files that can't be moved
        }
      }

      this.logger.logAction('files-organized-by-date', { path: folderPath, movedCount });
      return { success: true, movedCount, message: 'Files organized by date!' };
    } catch (error) {
      this.logger.logError('organizeByDate', error);
      throw error;
    }
  }

  async getStorageInfo(folderPath) {
    try {
      if (!this.permissionsManager.isAllowed(folderPath)) {
        throw new Error('Folder access not permitted');
      }

      let totalSize = 0;
      let fileCount = 0;
      let folderCount = 0;
      const categories = {};

      const traverse = async (dir) => {
        const files = await fs.readdir(dir, { withFileTypes: true });

        for (const file of files) {
          const fullPath = path.join(dir, file.name);

          try {
            const stats = await fs.stat(fullPath);

            if (file.isDirectory()) {
              folderCount++;
              await traverse(fullPath);
            } else {
              fileCount++;
              totalSize += stats.size;

              const category = config.getCategoryForFile(file.name);
              if (!categories[category]) {
                categories[category] = { count: 0, size: 0 };
              }
              categories[category].count++;
              categories[category].size += stats.size;
            }
          } catch (e) {
            // Skip inaccessible files
          }
        }
      };

      await traverse(folderPath);

      return {
        totalSize,
        totalSizeFormatted: this.formatBytes(totalSize),
        fileCount,
        folderCount,
        categories
      };
    } catch (error) {
      this.logger.logError('getStorageInfo', error);
      throw error;
    }
  }

  formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
}

module.exports = FileManager;
