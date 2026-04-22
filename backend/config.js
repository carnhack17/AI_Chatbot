// Configuration for AI Pet Assistant

class Config {
  constructor() {
    this.apiKey = process.env.ANTHROPIC_API_KEY;
    this.personality = process.env.PET_PERSONALITY || 'fun';
    this.nodeEnv = process.env.NODE_ENV || 'development';

    // API Configuration
    this.api = {
      model: 'claude-opus-4-6',
      maxTokens: 150,
      temperature: 0.7
    };

    // Chat Configuration
    this.chat = {
      maxHistoryLength: 10,
      responseTimeout: 30000 // 30 seconds
    };

    // File Operations Configuration
    this.files = {
      maxSearchResults: 100,
      maxFileListItems: 50,
      allowedExtensions: {
        images: ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp', '.bmp'],
        documents: ['.pdf', '.doc', '.docx', '.txt', '.xlsx', '.pptx', '.md'],
        videos: ['.mp4', '.avi', '.mov', '.mkv', '.wmv', '.flv', '.webm'],
        audio: ['.mp3', '.wav', '.flac', '.m4a', '.aac', '.ogg', '.wma']
      }
    };

    // Logging Configuration
    this.logging = {
      maxHistorySize: 1000,
      logFilePath: '.action-history.json'
    };

    // UI Configuration
    this.ui = {
      petTypes: ['cat', 'dog', 'fox'],
      defaultPetType: 'cat',
      personalities: ['fun', 'coach', 'business', 'dev'],
      defaultPersonality: 'fun'
    };

    // Validation
    this.validate();
  }

  validate() {
    if (!this.apiKey) {
      console.warn('⚠️ ANTHROPIC_API_KEY not set in .env file');
    }

    if (!this.ui.personalities.includes(this.personality)) {
      console.warn(`⚠️ Invalid personality "${this.personality}". Using "fun"`);
      this.personality = 'fun';
    }

    if (this.nodeEnv !== 'development' && this.nodeEnv !== 'production') {
      console.warn(`⚠️ Invalid NODE_ENV "${this.nodeEnv}". Using "development"`);
      this.nodeEnv = 'development';
    }
  }

  isDevelopment() {
    return this.nodeEnv === 'development';
  }

  isProduction() {
    return this.nodeEnv === 'production';
  }

  getPersonality() {
    return this.personality;
  }

  setPersonality(personality) {
    if (this.ui.personalities.includes(personality)) {
      this.personality = personality;
    }
  }

  getFileCategories() {
    return this.files.allowedExtensions;
  }

  getCategoryForFile(filename) {
    const ext = filename.slice(filename.lastIndexOf('.')).toLowerCase();

    for (const [category, extensions] of Object.entries(this.files.allowedExtensions)) {
      if (extensions.includes(ext)) {
        return category;
      }
    }

    return 'other';
  }

  toJSON() {
    return {
      personality: this.personality,
      environment: this.nodeEnv,
      petTypes: this.ui.petTypes,
      personalities: this.ui.personalities
    };
  }
}

module.exports = new Config();
