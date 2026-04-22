const fs = require('fs');
const path = require('path');

class Logger {
  constructor() {
    this.logFile = path.join(__dirname, '../.action-history.json');
    this.history = this.loadHistory();
  }

  loadHistory() {
    try {
      if (fs.existsSync(this.logFile)) {
        const data = fs.readFileSync(this.logFile, 'utf8');
        return JSON.parse(data) || [];
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
    return [];
  }

  saveHistory() {
    try {
      fs.writeFileSync(this.logFile, JSON.stringify(this.history, null, 2));
    } catch (error) {
      console.error('Failed to save history:', error);
    }
  }

  logAction(action, data = {}) {
    const entry = {
      timestamp: new Date().toISOString(),
      action,
      data,
      status: 'success'
    };
    this.history.push(entry);
    this.saveHistory();
    console.log(`[${action}]`, data);
  }

  logError(action, error) {
    const entry = {
      timestamp: new Date().toISOString(),
      action,
      error: error.message,
      status: 'error'
    };
    this.history.push(entry);
    this.saveHistory();
    console.error(`[ERROR ${action}]`, error.message);
  }

  getHistory(limit = 50) {
    return this.history.slice(-limit).reverse();
  }

  clearHistory() {
    this.history = [];
    this.saveHistory();
  }
}

module.exports = Logger;
