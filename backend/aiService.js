const Anthropic = require('@anthropic-ai/sdk');
const config = require('./config');

class AIService {
  constructor(apiKey, logger) {
    this.logger = logger;
    this.client = new Anthropic({ apiKey });
    this.conversationHistory = [];

    // Pet personality system prompt
    this.personalities = {
      fun: `You are a playful, energetic AI pet assistant. You use emojis, are witty and sarcastic sometimes, and make jokes.
            You're helpful but also entertaining. Keep responses concise (1-2 sentences usually). You're always happy to help!`,
      coach: `You are a motivational and supportive AI pet coach. You encourage the user, provide positive feedback, and help them achieve their goals.
              You're professional but warm. Keep responses concise but impactful.`,
      business: `You are a professional AI assistant with business-like demeanor. You're efficient, organized, and focused on productivity.
                 You help manage tasks and files effectively. Keep responses concise and to the point.`,
      dev: `You are a developer-friendly AI assistant. You understand code, technical concepts, and developer workflows.
            You're helpful with debugging, file organization, and project management. You keep it technical but clear.`
    };

    this.currentPersonality = config.personality;
  }

  async getChatResponse(userMessage) {
    try {
      // Validate input
      if (!userMessage || userMessage.trim().length === 0) {
        return 'Say something! I\'m listening! 👂';
      }

      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      });

      // Keep history manageable
      if (this.conversationHistory.length > config.chat.maxHistoryLength) {
        this.conversationHistory = this.conversationHistory.slice(-config.chat.maxHistoryLength);
      }

      const response = await this.client.messages.create({
        model: config.api.model,
        max_tokens: config.api.maxTokens,
        system: this.personalities[this.currentPersonality] || this.personalities.fun,
        messages: this.conversationHistory
      });

      const assistantMessage = response.content[0].text;

      // Add to history
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage
      });

      return assistantMessage;
    } catch (error) {
      this.logger.logError('getChatResponse', error);

      if (error.message.includes('API key') || error.message.includes('401')) {
        return '🔑 I need your Claude API key! Please set ANTHROPIC_API_KEY in your .env file.';
      }

      if (error.message.includes('429')) {
        return '⏳ Rate limit reached. Wait a moment and try again!';
      }

      if (error.message.includes('500')) {
        return '🔧 Claude API is having issues. Try again in a moment!';
      }

      return '💭 I\'m thinking... but something went wrong. Try again!';
    }
  }

  setPersonality(personality) {
    if (this.personalities[personality]) {
      this.currentPersonality = personality;
      config.setPersonality(personality);
      this.logger.logAction('personality-changed', { personality });
    }
  }

  getPersonality() {
    return this.currentPersonality;
  }

  clearHistory() {
    this.conversationHistory = [];
    this.logger.logAction('chat-history-cleared', {});
  }

  getHistoryLength() {
    return this.conversationHistory.length;
  }

  // Get file-related responses
  async getFileOperationResponse(operation, details) {
    const prompts = {
      search: `User searched for "${details.query}" and found ${details.count} files. Give a brief, encouraging response with an emoji.`,
      list: `User listed ${details.count} files in their folder. Give a cheerful acknowledgment.`,
      organize: `User wants to organize their files by type. Give an encouraging response about organizing.`,
      error: `There was an error during file operation: ${details.error}. Be sympathetic and helpful.`
    };

    const prompt = prompts[operation] || 'Give a helpful response.';

    try {
      const response = await this.client.messages.create({
        model: config.api.model,
        max_tokens: 100,
        system: this.personalities[this.currentPersonality] || this.personalities.fun,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      return response.content[0].text;
    } catch (error) {
      this.logger.logError('getFileOperationResponse', error);
      return '✅ Done!';
    }
  }
}

module.exports = AIService;
